pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'GitHub source code checkout'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t letter-checker:v1 .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f letter-app || true
                    docker run -d \
                    --name letter-app \
                    -p 8081:80 \
                    letter-checker:v1
                '''
            }
        }

        stage('Test Application') {
            steps {
                sh 'curl --fail http://localhost:8081'
            }
        }
    }
}
