pipeline {
    agent any

    stages {
        stage('Clone Repository') {
            steps {
                checkout scm
            }
        }
        
        stage('Stop old containers') {
            steps {
                bat 'docker compose down'
            }
        }
        
        stage('Build & run') {
            steps {
                bat 'docker compose up -d --build'
            }
        }
    }
}
