pipeline {
  agent any

  environment {
    NODE_VERSION = '18'
    NPM_CACHE = "${WORKSPACE}/.npm"
  }

  stages {
    stage('Checkout') {
      steps {
        echo 'Checking out code from repository...'
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        echo 'Installing npm dependencies...'
        sh '''
          npm cache clean --force
          npm install
        '''
      }
    }

    stage('Lint') {
      steps {
        echo 'Running ESLint...'
        sh 'npm run lint || true'
      }
    }

    stage('Test') {
      steps {
        echo 'Running tests...'
        sh 'npm test -- --passWithNoTests'
      }
    }

    stage('Build') {
      steps {
        echo 'Building application...'
        sh 'npm run build'
      }
    }
  }

  post {
    always {
      echo 'Pipeline execution completed'
      junit 'test-results/**/*.xml' || true
    }

    success {
      echo 'Pipeline succeeded!'
    }

    failure {
      echo 'Pipeline failed!'
    }

    cleanup {
      deleteDir()
    }
  }
}
