pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Build') {
      steps {
        sh 'cd app && npm ci && npm run build'
      }
    }

    stage('Test') {
      steps {
        sh 'cd app && npm ci && npm test -- --watchAll=false'
      }
    }

    stage('Code Quality') {
      steps {
        echo 'SonarQube analysis stage (to be connected)'
      }
    }

    stage('Security') {
      steps {
        echo 'Snyk scan stage (to be connected)'
      }
    }

    stage('Deploy') {
      steps {
        sh 'docker-compose up -d --build'
      }
    }
  }
}
