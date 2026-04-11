param(
  [int]$Port = 8080
)

$ErrorActionPreference = 'Stop'

$java = Get-Command java -ErrorAction SilentlyContinue
if (-not $java) {
  throw 'Java is required to run Jenkins. Install Java 17+ and retry.'
}

$jenkinsDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$jenkinsHome = Join-Path $jenkinsDir 'jenkins_home'
$jenkinsWar = Join-Path $jenkinsDir 'jenkins.war'
$downloadUrl = 'https://get.jenkins.io/war-stable/latest/jenkins.war'

if (-not (Test-Path $jenkinsDir)) {
  New-Item -ItemType Directory -Path $jenkinsDir | Out-Null
}

if (-not (Test-Path $jenkinsHome)) {
  New-Item -ItemType Directory -Path $jenkinsHome | Out-Null
}

if (-not (Test-Path $jenkinsWar)) {
  Write-Host "Downloading Jenkins WAR from $downloadUrl ..."
  Invoke-WebRequest -Uri $downloadUrl -OutFile $jenkinsWar
  Write-Host "Downloaded Jenkins to $jenkinsWar"
}

Write-Host "Starting Jenkins on http://localhost:$Port"
Write-Host "JENKINS_HOME = $jenkinsHome"

Push-Location $jenkinsDir
try {
  & java -jar $jenkinsWar --httpPort=$Port --httpListenAddress=0.0.0.0 --webroot="$jenkinsHome\war" --httpKeepAliveTimeout=30
} finally {
  Pop-Location
}
