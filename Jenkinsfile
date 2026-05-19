pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Installing dependencies and building the application'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated unit tests'
                sh 'npm test'
            }
        }

        stage('Code Quality') {
            steps {
                echo 'Running code quality check using ESLint'
                sh 'npm run lint'
            }
        }

        stage('Security') {
            steps {
                echo 'Running dependency vulnerability scan'
                sh 'npm audit --audit-level=high || true'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Building and deploying Docker container to test environment'
                sh 'docker build -t sit753-task-manager .'
                sh 'docker stop sit753-task-manager || true'
                sh 'docker rm sit753-task-manager || true'
                sh 'docker run -d -p 3000:3000 --name sit753-task-manager sit753-task-manager'
            }
        }

        stage('Release') {
            steps {
                echo 'Archiving release artefacts'
                archiveArtifacts artifacts: '**/*', fingerprint: true
            }
        }

        stage('Monitoring') {
            steps {
                echo 'Checking application health endpoint'
                sh 'sleep 5'
                sh 'curl http://localhost:3000/health'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully.'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
