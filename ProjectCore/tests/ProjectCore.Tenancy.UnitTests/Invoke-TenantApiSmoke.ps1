param([int]$Port = 5079, [int]$FrontendPort = 3079, [string]$PlaywrightModule, [switch]$ShareMasterDatabase)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$dll = Join-Path $root 'ProjectCore.Presentation.API\bin\Release\net9.0\ProjectCore.Presentation.API.dll'
if (!(Test-Path $dll)) { throw 'Build API in Release first.' }
$id = [guid]::NewGuid().ToString('N')
$prefix = "ProjectCore_TenancySmoke_$id"
$server = 'Server=(localdb)\MSSQLLocalDB;Integrated Security=True;TrustServerCertificate=True'
$master = "$server;Database=${prefix}_Master"
$shared = if ($ShareMasterDatabase) { $master } else { "$server;Database=${prefix}_Shared" }
$isolated = "$server;Database=${prefix}_Isolated"
$base = "http://localhost:$Port"
$frontend = "http://localhost:$FrontendPort"
$logDir = Join-Path ([IO.Path]::GetTempPath()) $prefix
$password = "Smoke!$id"
if ($PlaywrightModule -and $Port -eq $FrontendPort) { throw 'API and frontend ports must differ.' }
$ports = if ($PlaywrightModule) { @($Port, $FrontendPort) } else { @($Port) }
foreach ($testPort in $ports) {
    $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $testPort)
    try { $listener.Start() } finally { $listener.Stop() }
}
function Call-Api {
    param($Method, $Path, $Body = $null, $Token = $null, [hashtable]$Headers = @{}, [int]$Expect = 200)
    $headersToSend = $Headers.Clone()
    if ($Token) { $headersToSend.Authorization = "Bearer $Token" }
    $request = @{ Uri = "$base$Path"; Method = $Method; UseBasicParsing = $true; Headers = $headersToSend }
    if ($null -ne $Body) {
        $request.ContentType = 'application/json'
        $request.Body = ConvertTo-Json -InputObject $Body -Depth 10 -Compress
    }
    try {
        $response = Invoke-WebRequest @request
        $status = [int]$response.StatusCode
        $payload = $response.Content
    } catch {
        if (!$_.Exception.Response) { throw }
        $status = [int]$_.Exception.Response.StatusCode
        $payload = $_.ErrorDetails.Message
        if (!$payload -and $_.Exception.Response -is [System.Net.HttpWebResponse]) {
            $reader = [IO.StreamReader]::new($_.Exception.Response.GetResponseStream())
            try { $payload = $reader.ReadToEnd() } finally { $reader.Dispose() }
        }
    }
    if ($status -ne $Expect) { throw "$Method $Path returned $status, expected $Expect. Response: $payload. Logs: $logDir" }
    if ($payload -and $payload.TrimStart().StartsWith('{')) { return ($payload | ConvertFrom-Json).data }
}
function Login($Name, $TenantId = $null, [int]$Expect = 200) {
    Call-Api POST '/api/auth/login' @{ userNameOrEmail = "$Name@example.com"; password = $password; tenantId = $TenantId } -Expect $Expect
}
function Start-TestApi($LogName) {
    $start = @{
        FilePath = 'dotnet'
        ArgumentList = ('"{0}"' -f $dll)
        WorkingDirectory = $logDir
        WindowStyle = 'Hidden'
        PassThru = $true
        RedirectStandardOutput = (Join-Path $logDir "$LogName.log")
        RedirectStandardError = (Join-Path $logDir "$LogName.err.log")
    }
    Start-Process @start
}
function Wait-ForHostSession($Process) {
    for ($attempt = 0; $attempt -lt 45; $attempt++) {
        if ($Process.HasExited) { throw "API stopped during startup. Logs: $logDir" }
        try { return (Login hostadmin) } catch { Start-Sleep -Milliseconds 500 }
    }
    throw "Host Admin could not sign in after startup. Logs: $logDir"
}
function Get-RootOrganizationIds($ConnectionString) {
    $connection = [System.Data.SqlClient.SqlConnection]::new($ConnectionString)
    try {
        $connection.Open()
        $command = $connection.CreateCommand()
        try {
            $command.CommandText = 'SELECT Id FROM dbo.Organizations WHERE ParentId IS NULL;'
            $reader = $command.ExecuteReader()
            try {
                while ($reader.Read()) { $reader.GetGuid(0).ToString() }
            } finally { $reader.Dispose() }
        } finally { $command.Dispose() }
    } finally { $connection.Dispose() }
}
$api = $null
$next = $null
$settings = @{
    ASPNETCORE_ENVIRONMENT = 'TenancySmoke'
    ASPNETCORE_URLS = $base
    ConnectionStrings__DefaultConnection = $master
    ConnectionStrings__SharedTenantConnection = $shared
    DatabaseMigration__RunOnStartup = 'true'
    AdminSeed__RunOnStartup = 'true'
    ADMIN_USERNAME = 'hostadmin'
    ADMIN_EMAIL = 'hostadmin@example.com'
    ADMIN_PASSWORD = $password
    JwtSettings__Issuer = 'ProjectCore.TenancySmoke'
    JwtSettings__Audience = 'ProjectCore.TenancySmoke'
    JwtSettings__SecretKey = [guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')
    JwtSettings__AccessTokenExpirationMinutes = '15'
    Cors__AllowedOrigins__0 = $frontend
    NEXT_PUBLIC_API_URL = $base
}
$previousSettings = @{}
try {
    New-Item -ItemType Directory -Path $logDir | Out-Null
    foreach ($key in $settings.Keys) {
        $previousSettings[$key] = [Environment]::GetEnvironmentVariable($key)
        [Environment]::SetEnvironmentVariable($key, $settings[$key])
    }
    $api = Start-TestApi 'api-initial'
    $hostSession = Wait-ForHostSession $api
    if (!$hostSession.user.isSystemAdmin -or $hostSession.user.tenantId) { throw 'Host seed failed.' }
    $hostToken = $hostSession.accessToken
    $null = Call-Api POST '/api/users' @{ userName = 'tenadmin'; email = 'tenadmin@example.com'; password = $password } $hostToken -Expect 201
    $member = Call-Api POST '/api/users' @{ userName = 'member'; email = 'member@example.com'; password = $password } $hostToken -Expect 201
    $null = Call-Api POST '/api/users' @{ userName = 'duplicateemail'; email = 'member@example.com'; password = $password } $hostToken -Expect 409
    $null = Call-Api POST '/api/users' @{ userName = 'member'; email = 'duplicate@example.com'; password = $password } $hostToken -Expect 409
    $a = Call-Api POST '/api/host/tenants' @{ name = 'Shared A'; adminEmail = 'tenadmin@example.com' } $hostToken -Expect 201
    $b = Call-Api POST '/api/host/tenants' @{ name = 'Shared B'; adminEmail = 'member@example.com' } $hostToken -Expect 201
    $c = Call-Api POST '/api/host/tenants' @{ name = 'Isolated'; adminEmail = 'tenadmin@example.com'; connectionString = $isolated } $hostToken -Expect 201
    if (!$c.isIsolated -or $a.isIsolated) { throw 'Unexpected storage mode.' }
    # The new isolated tenant first becomes a startup migration target on the next boot.
    Stop-Process -Id $api.Id
    if (!$api.WaitForExit(10000)) { throw 'Initial API process did not exit.' }
    $api = Start-TestApi 'api-restarted'
    $hostSession = Wait-ForHostSession $api
    if (!$hostSession.user.isSystemAdmin -or $hostSession.user.tenantId) { throw 'Host scope changed after restart.' }
    if (@(Login tenadmin -Expect 409).Count -ne 2) { throw 'Tenant selection did not list both memberships.' }
    $null = Login tenadmin $b.id -Expect 403
    $adminA = (Login tenadmin $a.id).accessToken
    $adminB = (Login member $b.id).accessToken
    $adminC = (Login tenadmin $c.id).accessToken
    $null = Call-Api POST '/api/permissions/scan' $null $adminA -Expect 403
    $rootA = Call-Api POST '/api/tenant/organizations' @{ name = 'Root A' } $adminA -Expect 201
    $branches = @('East', 'West', 'North' | ForEach-Object {
        Call-Api POST '/api/tenant/organizations' @{ name = $_; parentId = $rootA.id } $adminA -Expect 201
    })
    $rootB = Call-Api POST '/api/tenant/organizations' @{ name = 'Root B' } $adminB -Expect 201
    $rootC = Call-Api POST '/api/tenant/organizations' @{ name = 'Root C' } $adminC -Expect 201
    $sharedRoots = @(Get-RootOrganizationIds $shared)
    $isolatedRoots = @(Get-RootOrganizationIds $isolated)
    if ($sharedRoots.Count -ne 2 -or $rootA.id -notin $sharedRoots -or $rootB.id -notin $sharedRoots -or
        $isolatedRoots.Count -ne 1 -or $rootC.id -notin $isolatedRoots) {
        throw 'Roots were not written to their expected physical databases.'
    }
    $seen = (Call-Api GET '/api/tenant/organizations' $null $adminA).organizations
    if ($seen.Count -ne 4 -or $rootB.id -in $seen.id -or $rootC.id -in $seen.id) { throw 'Organization isolation failed.' }
    $seenIsolated = (Call-Api GET '/api/tenant/organizations' $null $adminC).organizations
    if ($seenIsolated.Count -ne 1 -or $seenIsolated[0].id -ne $rootC.id) { throw 'Isolated DB routing failed.' }
    $null = Call-Api GET '/api/tenant/organizations' $null $adminA @{ 'X-Tenant-Id' = $b.id } -Expect 403
    $null = Call-Api GET '/api/tenant/workspace/organization' $null $adminA @{ 'X-Org-Id' = $branches[0].id }
    $null = Call-Api POST '/api/tenant/members' @{ email = 'member@example.com' } $adminA
    $null = Call-Api POST '/api/tenant/members' @{ email = 'member@example.com' } $adminA
    $memberSession = Login member $a.id
    if ($memberSession.user.isTenantAdmin) { throw 'Admin privilege leaked between tenants.' }
    $memberToken = $memberSession.accessToken
    $null = Call-Api GET '/api/tenant/roles' $null $memberToken -Expect 403
    $null = Call-Api GET '/api/tenant/workspace' $null $memberToken -Expect 403
    $permissions = Call-Api GET '/api/tenant/roles/permissions' $null $adminA
    $ids = @($permissions | Where-Object { $_.code -in 'TENANTWORKSPACE.SUMMARY', 'TENANTWORKSPACE.ORGANIZATION', 'TENANTWORKSPACE.RENAMEORGANIZATION' } | ForEach-Object id)
    if ($ids.Count -ne 3) { throw 'Workspace permissions missing.' }
    $role = Call-Api POST '/api/tenant/roles' @{ roleName = 'Reader'; permissionIds = $ids } $adminA -Expect 201
    $null = Call-Api GET "/api/tenant/roles/$($role.id)" $null $adminB -Expect 404
    $null = Call-Api PUT "/api/tenant/roles/$($role.id)" @{ name = 'Wrong tenant' } $adminB -Expect 404
    $updatedRole = Call-Api PUT "/api/tenant/roles/$($role.id)" @{ name = 'Workspace reader' } $adminA
    if ($updatedRole.name -ne 'Workspace reader') { throw 'Role update failed in tenant.' }
    $null = Call-Api PUT "/api/tenant/members/$($member.id)/roles" @{ roleIds = @($role.id) } $adminA
    $null = Call-Api GET '/api/tenant/workspace' $null $memberToken
    $null = Call-Api GET '/api/tenant/workspace/organization' $null $memberToken -Expect 403
    $null = Call-Api PATCH '/api/tenant/workspace/organization' @{ name = 'Must not change' } $memberToken -Expect 403
    $grantPath = "/api/tenant/organizations/members/$($member.id)"
    $branchIds = @($branches[0].id, $branches[1].id)
    $null = Call-Api PUT $grantPath @{ orgIds = $branchIds; defaultOrgId = $branchIds[0] } $adminA
    $null = Call-Api PUT $grantPath @{ orgIds = $branchIds; defaultOrgId = $branchIds[1] } $adminA
    $null = Call-Api PUT $grantPath @{ orgIds = @($rootB.id); defaultOrgId = $rootB.id } $adminA -Expect 400
    $options = Call-Api GET '/api/tenant/organizations' $null $memberToken
    if ($options.defaultOrgId -ne $branchIds[1] -or $options.organizations.Count -ne 2) { throw 'Direct or default org grants failed.' }
    $null = Call-Api GET '/api/tenant/workspace/organization' $null $memberToken @{ 'X-Org-Id' = $branches[2].id } -Expect 403
    $branch = Call-Api GET '/api/tenant/workspace/organization' $null $memberToken @{ 'X-Org-Id' = $branches[0].id }
    if ($branch.name -ne 'East' -or !$branch.canEdit) { throw 'Missing-org request changed data or effective write permission.' }
    $branch = Call-Api GET '/api/tenant/workspace/organization' $null $memberToken @{ 'X-Org-Id' = $branches[1].id }
    if ($branch.name -ne 'West') { throw 'The second direct organization was not accessible.' }
    $null = Call-Api PUT $grantPath @{ orgIds = @($rootA.id); defaultOrgId = $rootA.id } $adminA
    $rootWorkspace = Call-Api GET '/api/tenant/workspace/organization' $null $memberToken @{ 'X-Org-Id' = $rootA.id }
    if ($rootWorkspace.id -ne $rootA.id) { throw 'The granted root organization was not accessible.' }
    $renamed = Call-Api PATCH '/api/tenant/workspace/organization' @{ name = 'North renamed' } $memberToken @{ 'X-Org-Id' = $branches[2].id }
    if ($renamed.name -ne 'North renamed') { throw 'Org-scoped write failed with valid scope and permission.' }
    $null = Call-Api GET '/api/tenant/workspace/organization' $null $memberToken @{ 'X-Org-Id' = $rootB.id } -Expect 403
    $newSession = Call-Api POST '/api/auth/refresh' @{ accessToken = $memberToken; refreshToken = $memberSession.refreshToken }
    $profile = Call-Api GET '/api/auth/me' $null $newSession.accessToken
    if ($profile.tenantId -ne $a.id -or $profile.isTenantAdmin) { throw 'Refresh changed the tenant scope.' }
    $null = Call-Api POST '/api/auth/refresh' @{ accessToken = $memberToken; refreshToken = $memberSession.refreshToken } -Expect 401
    if ($PlaywrightModule) {
        $employee = Call-Api POST '/api/users' @{ userName = 'employee'; email = 'employee@example.com'; password = $password } $hostToken -Expect 201
        $null = Call-Api POST '/api/tenant/members' @{ email = 'employee@example.com' } $adminA
        $null = Call-Api PUT "/api/tenant/members/$($employee.id)/roles" @{ roleIds = @($role.id) } $adminA
    }
    "Startup migrations and tenant API smoke passed. Co-located Master and Shared DB: $([bool]$ShareMasterDatabase)."
    if ($PlaywrightModule) {
        $frontendRoot = Join-Path (Split-Path $root -Parent) 'fe_nextjs'
        $startNext = @{
            FilePath = 'node'
            ArgumentList = @('node_modules/next/dist/bin/next', 'dev', '--webpack', '--hostname', 'localhost', '--port', $FrontendPort)
            WorkingDirectory = $frontendRoot
            WindowStyle = 'Hidden'
            PassThru = $true
            RedirectStandardOutput = (Join-Path $logDir 'next.log')
            RedirectStandardError = (Join-Path $logDir 'next.err.log')
        }
        $next = Start-Process @startNext
        $ready = $false
        for ($attempt = 0; $attempt -lt 20 -and !$ready; $attempt++) {
            if ($next.HasExited) { throw "Next.js stopped during startup. Logs: $logDir" }
            try {
                $probe = Invoke-WebRequest -Uri "$frontend/login" -UseBasicParsing -TimeoutSec 8
                $ready = $probe.StatusCode -eq 200
            } catch { Start-Sleep -Milliseconds 500 }
        }
        if (!$ready) { throw "Next.js did not become ready. Logs: $logDir" }
        node (Join-Path $PSScriptRoot 'tenant-browser-smoke.mjs') $PlaywrightModule $frontend
        if ($LASTEXITCODE -ne 0) { throw "Browser smoke failed. Logs: $logDir" }
    }
} finally {
    if ($next -and !$next.HasExited) { taskkill.exe /PID $next.Id /T /F | Out-Null }
    if ($api -and !$api.HasExited) { Stop-Process -Id $api.Id; $api.WaitForExit(5000) | Out-Null }
    foreach ($key in $previousSettings.Keys) { [Environment]::SetEnvironmentVariable($key, $previousSettings[$key]) }
    $cleanup = [System.Data.SqlClient.SqlConnection]::new("$server;Database=master")
    try {
        $cleanup.Open()
        foreach ($suffix in 'Master', 'Shared', 'Isolated') {
            $name = "${prefix}_$suffix"
            if ($name -notmatch '^ProjectCore_TenancySmoke_[a-f0-9]{32}_(Master|Shared|Isolated)$') { throw 'Unexpected test database name.' }
            $command = $cleanup.CreateCommand()
            $command.CommandText = "IF DB_ID(N'$name') IS NOT NULL BEGIN ALTER DATABASE [$name] SET SINGLE_USER WITH ROLLBACK IMMEDIATE; DROP DATABASE [$name]; END;"
            try { $null = $command.ExecuteNonQuery() } finally { $command.Dispose() }
        }
    } finally { $cleanup.Dispose() }
    "Test logs: $logDir"
}
