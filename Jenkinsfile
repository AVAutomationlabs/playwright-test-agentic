pipeline {
  agent any

  parameters {
    choice(
      name: 'SUITE_TYPE',
      choices: ['Full suite', 'Partial suite'],
      description: 'Run the full test suite or a single spec file.'
    )
    choice(
      name: 'SPEC_FILE',
      choices: [
        'tests/example.spec.ts',
        'tests/seed.spec.ts',
        'tests/saucedemo/happy-path.spec.ts',
        'tests/saucedemo/navigation.spec.ts',
        'tests/saucedemo/order.spec.ts',
        'tests/saucedemo/security.spec.ts',
        'tests/saucedemo/seed.spec.ts',
        'tests/saucedemo/validation.spec.ts'
      ],
      description: 'Select a spec file when Partial suite is selected.'
    )
    string(
      name: 'WORKERS',
      defaultValue: '1',
      description: 'Number of Playwright workers to use.'
    )
    string(
      name: 'BROWSERS',
      defaultValue: 'chromium',
      description: 'Comma-separated list of browsers to use. Example: chromium,firefox'
    )
  }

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
          def workers = params.WORKERS ?: '1'
          def browsers = params.BROWSERS.tokenize(',').collect { it.trim() }.findAll { it }
          if (!browsers) {
            browsers = ['chromium']
          }
          def browserArgs = browsers.collect { "--project=${it}" }.join(' ')
          def suiteCommand = params.SUITE_TYPE == 'Partial suite' ? params.SPEC_FILE : ''
          def command = "npx playwright test ${suiteCommand} ${browserArgs} --workers=${workers} --reporter=html,junit"

          if (isUnix()) {
            sh command
          } else {
            bat command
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
