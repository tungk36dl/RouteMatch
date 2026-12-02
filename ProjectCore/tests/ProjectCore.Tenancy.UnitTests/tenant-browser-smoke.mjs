import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const [modulePath, frontend] = process.argv.slice(2);
const { chromium } = await import(pathToFileURL(modulePath).href);
const browser = await chromium.launch({ channel: "msedge", headless: true });

async function signIn(page, email, tenantName) {
  await page.goto(`${frontend}/login`);
  await page.getByLabel("Username or Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(process.env.ADMIN_PASSWORD);
  const submit = page.getByRole("button", { name: "Sign In", exact: true });
  await submit.click();
  if (tenantName) {
    const tenant = page.getByLabel("Tenant", { exact: true });
    try {
      await tenant.selectOption({ label: tenantName });
    } catch (error) {
      console.error("Tenant selection did not appear", new URL(page.url()).pathname,
        (await page.locator("body").innerText()).slice(0, 550));
      throw error;
    }
    await submit.click();
  }
  try {
    await page.getByRole("link", { name: "Dashboard", exact: true }).waitFor();
  } catch (error) {
    console.error("Sign-in did not reach the dashboard", new URL(page.url()).pathname,
      (await page.locator("body").innerText()).slice(0, 550));
    throw error;
  }
}

try {
  const withoutScripts = await browser.newContext({ javaScriptEnabled: false });
  try {
    const loginPage = await withoutScripts.newPage();
    await loginPage.goto(`${frontend}/login`);
    assert.equal(await loginPage.locator("form").getAttribute("method"), "post");
    assert.equal(await loginPage.getByRole("button", { name: "Sign In", exact: true }).isDisabled(), true);
  } finally {
    await withoutScripts.close();
  }

  const host = await browser.newPage();
  await signIn(host, "hostadmin@example.com");
  await host.getByRole("link", { name: "Tenants", exact: true }).click();
  await host.getByLabel("Tenant name").fill("Browser-created tenant");
  await host.getByLabel("Tenant administrator email").fill("member@example.com");
  await host.getByRole("button", { name: "Create tenant", exact: true }).click();
  await host.getByText("Browser-created tenant", { exact: true }).waitFor();
  await host.close();

  const context = await browser.newContext();
  const eastTab = await context.newPage();
  await signIn(eastTab, "tenadmin@example.com", "Shared A");
  await eastTab.getByText("Shared A", { exact: true }).waitFor();
  await eastTab.getByRole("link", { name: "Tenant Administration", exact: true }).click();
  const organizations = eastTab.locator("section").filter({
    has: eastTab.getByRole("heading", { name: "Organizations", exact: true }),
  });
  await organizations.getByLabel("Organization name", { exact: true }).fill("Browser branch");
  await organizations.locator('select[name="parentId"]').selectOption({ label: "Root A" });
  await organizations.getByRole("button", { name: "Create organization", exact: true }).click();
  await organizations.getByRole("listitem").filter({ hasText: "Browser branch" }).waitFor();
  await eastTab.getByLabel("Organization", { exact: true })
    .getByRole("option", { name: "Browser branch", exact: true }).waitFor({ state: "attached" });
  await eastTab.getByRole("link", { name: "Dashboard", exact: true }).click();

  const workspaceOrganizationPath = "/api/tenant/workspace/organization";
  const isOrgWorkspace = (request) => new URL(request.url()).pathname === workspaceOrganizationPath;

  async function chooseOrg(page, name) {
    const switcher = page.getByLabel("Organization", { exact: true });
    const option = switcher.getByRole("option", { name, exact: true });
    const id = await option.getAttribute("value");
    const scopedRequest = page.waitForRequest((request) =>
      isOrgWorkspace(request) && request.headers()["x-org-id"] === id);
    await switcher.selectOption(id);
    await scopedRequest;
    await page.locator("section").getByText(name, { exact: true }).waitFor();
    return id;
  }

  const eastId = await chooseOrg(eastTab, "East");
  const popup = eastTab.waitForEvent("popup");
  await eastTab.evaluate(() => window.open(location.href, "_blank"));
  const westTab = await popup;
  try {
    await westTab.getByText("Shared A", { exact: true }).waitFor();
  } catch (error) {
    console.error("New tab did not load the tenant workspace", westTab.url(),
      (await westTab.locator("body").innerText()).slice(0, 550));
    throw error;
  }
  assert.equal(await westTab.getByLabel("Organization", { exact: true }).inputValue(), "");
  await chooseOrg(westTab, "West");

  assert.equal(await eastTab.getByLabel("Organization", { exact: true }).inputValue(), eastId,
    JSON.stringify(await eastTab.evaluate(() => ({
      url: location.pathname,
      orgState: Object.entries(sessionStorage).filter(([key]) => key.startsWith("active-org:")),
      heading: document.querySelector("main section h2")?.textContent,
    }))));
  const reload = await eastTab.reload();
  assert.equal(reload.status(), 200);
  await eastTab.locator("section").getByText("East", { exact: true }).waitFor();
  await westTab.locator("section").getByText("West", { exact: true }).waitFor();

  // Each tab receives one simulated access expiry; refresh itself hits the real API.
  const refreshRequests = [];
  context.on("request", (request) => {
    if (request.method() === "POST" && new URL(request.url()).pathname === "/api/auth/refresh")
      refreshRequests.push(request);
  });
  for (const page of [eastTab, westTab]) {
    await page.route((url) => url.pathname === workspaceOrganizationPath,
      (route) => route.fulfill({ status: 401, headers: { "access-control-allow-origin": frontend }, json: {} }),
      { times: 1 });
  }
  await Promise.all([chooseOrg(eastTab, "West"), chooseOrg(westTab, "East")]);
  assert.equal(refreshRequests.length, 1);
  console.log("T4/T9: org creation, reload, independent tabs and shared-token refresh passed.");

  const editName = eastTab.getByLabel("Organization name", { exact: true });
  await editName.fill("Unsaved West draft");
  await chooseOrg(eastTab, "East");
  assert.equal(await editName.inputValue(), "East");
  const draftSave = eastTab.waitForRequest((request) => isOrgWorkspace(request) && request.method() === "PATCH");
  await editName.fill("East (edited in browser)");
  await eastTab.getByRole("button", { name: "Save", exact: true }).click();
  const saved = await draftSave;
  assert.equal(saved.headers()["x-org-id"], eastId);
  assert.equal(saved.postDataJSON().name, "East (edited in browser)");
  await eastTab.locator("section").getByText("East (edited in browser)", { exact: true }).waitFor();

  // Hold the response for the previous org until the current org is already rendered.
  let releaseResponse;
  const holdResponse = new Promise((resolve) => { releaseResponse = resolve; });
  await eastTab.route((url) => url.pathname === workspaceOrganizationPath, async (route) => {
    const response = await route.fetch();
    await holdResponse;
    await route.fulfill({ response });
  }, { times: 1 });
  const switcher = eastTab.getByLabel("Organization", { exact: true });
  const westId = await switcher.getByRole("option", { name: "West", exact: true }).getAttribute("value");
  const isWestRequest = (request) => isOrgWorkspace(request) && request.headers()["x-org-id"] === westId;
  const oldRequestSent = eastTab.waitForRequest(isWestRequest);
  const oldResponse = eastTab.waitForResponse((response) => isWestRequest(response.request()));
  try {
    await switcher.selectOption(westId);
    await oldRequestSent;
    await chooseOrg(eastTab, "East (edited in browser)");
  } finally {
    releaseResponse();
  }
  await (await oldResponse).finished();
  assert.equal(await editName.inputValue(), "East (edited in browser)");
  console.log("FE-03: draft isolation, stale-response isolation and org-scoped write passed.");

  const member = await browser.newPage();
  await signIn(member, "member@example.com", "Shared A");
  await member.locator("section").getByText("Root A", { exact: true }).waitFor();
  assert.equal(await member.getByRole("link", { name: "Tenant Administration", exact: true }).count(), 0);
  await chooseOrg(member, "North renamed");
  await member.close();

  const employee = await browser.newPage();
  await signIn(employee, "employee@example.com");
  await employee.getByRole("heading", { name: "Tenant workspace", exact: true }).waitFor();
  await employee.locator("section").getByText("Shared A", { exact: true }).waitFor();
  assert.equal(await employee.getByLabel("Organization", { exact: true }).count(), 0);
  assert.equal(await employee.getByRole("button", { name: "Save", exact: true }).count(), 0);
  await employee.close();
  console.log("T10–T13: role isolation, default org, root inheritance and tenant workspace with no org passed.");
} finally {
  await browser.close();
}
