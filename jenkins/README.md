# Jenkins Pipeline Setup

This repository includes a declarative Jenkins pipeline in `Jenkinsfile`.

## What the pipeline does

- checks out repository sources
- installs npm dependencies
- installs Playwright browsers
- runs Playwright tests with HTML and JUnit reporters
- archives `playwright-report/**`
- publishes JUnit XML results from `test-results/**/*.xml`

## Configure a Jenkins job

1. Open Jenkins in your browser:
   - `http://localhost:8081`

2. Create a new item:
   - Enter a name (for example `playwright-e2e`)
   - Select `Pipeline`
   - Click `OK`

3. Under `Pipeline` configuration:
   - Set `Definition` to `Pipeline script from SCM`
   - Choose `Git`
   - For `Repository URL` use the GitHub URL for this repo:
     - `https://github.com/AVAutomationlabs/playwright-test-agentic.git`
   - Set `Branches to build` to the branch you want, for example:
     - `*/saucedemo-order`
   - Set `Script Path` to `Jenkinsfile`

4. Save the job.

5. Configure build parameters when you run the job:
   - `SUITE_TYPE`: `Full suite` or `Partial suite`
   - `SPEC_FILE`: choose the spec file to run when `Partial suite` is selected
   - `WORKERS`: number of Playwright workers (default `1`)
   - `BROWSERS`: comma-separated browsers to run, for example:
     - `chromium`
     - `chromium,firefox`
     - `chromium,firefox,webkit`

> Note: `SPEC_FILE` is only used when `Partial suite` is selected.

> Tip: To use a checkbox-style multi-select for `BROWSERS`, install the Jenkins `Extended Choice Parameter` plugin and configure a checkbox parameter named `BROWSERS` with values `chromium`, `firefox`, and `webkit`.

5. Run the job.

## If Jenkins cannot access your repo via SCM

If `Pipeline script from SCM` cannot read your repo, use `Pipeline` definition and paste this snippet:

```groovy
pipeline {
  agent any

  environment {
    CI = 'true'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install dependencies') {
      steps {
        script {
          if (isUnix()) {
            sh 'npm install'
          } else {
            bat 'npm install'
          }
        }
      }
    }

    stage('Install Playwright browsers') {
      steps {
        script {
          if (isUnix()) {
            sh 'npx playwright install --with-deps'
          } else {
            bat 'npx playwright install'
          }
        }
      }
    }

    stage('Run Playwright tests') {
      steps {
        script {
          if (isUnix()) {
            sh 'npx playwright test --reporter=html,junit'
          } else {
            bat 'npx playwright test --reporter=html,junit'
          }
        }
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'test-results/**/*.xml'
      archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
      archiveArtifacts artifacts: 'test-results/**/*.xml', allowEmptyArchive: true
    }
    success {
      echo 'Playwright tests passed.'
    }
    failure {
      echo 'Playwright tests failed.'
    }
  }
}
```

## Notes

- Jenkins needs access to `java` on the agent running the job.
- The repo already includes `package.json` with a `test` script.
- If you want, I can also help you install Jenkins plugins and create a Git-based pipeline job step-by-step.
