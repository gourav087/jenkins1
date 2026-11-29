pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Fetching code from GitHub'
                checkout scm
            }
        }

        stage('Build Information') {
            steps {
                echo 'JACIT Kubernetes CI/CD Project'
                sh 'ls -la'
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Success') {
            steps {
                echo 'GitHub integration successful!'
            }
        }
    }
}
