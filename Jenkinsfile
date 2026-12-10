pipeline {
    agent any

    options {
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
        disableConcurrentBuilds()
    }

    parameters {
        booleanParam(name: 'RUN_SELENIUM', defaultValue: true, description: 'Run Selenium Java + TestNG UI tests')
        booleanParam(name: 'RUN_CYPRESS', defaultValue: true, description: 'Run Cypress E2E tests')
        booleanParam(name: 'RUN_JMETER', defaultValue: true, description: 'Run JMeter API performance test')
        string(name: 'JMETER_THREADS', defaultValue: '5', description: 'JMeter virtual users')
        string(name: 'JMETER_RAMPUP', defaultValue: '5', description: 'JMeter ramp-up period (seconds)')
        string(name: 'JMETER_LOOPS', defaultValue: '2', description: 'JMeter loop count')
    }

    environment {
        PROJECT_DIR = '/Users/atharvagahine/Desktop/CampusCare'
        JAVA_HOME = '/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home'
        PATH = '/opt/homebrew/opt/openjdk@21/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin'
        CAMPUSCARE_BASE_URL = 'http://127.0.0.1:5174'
        CAMPUSCARE_API_URL = 'http://localhost:5001'
        CAMPUSCARE_HEADLESS = 'true'
    }

    stages {
        stage('Checkout / Project Inspection') {
            steps {
                dir("${PROJECT_DIR}") {
                    sh '''
                        echo "Project directory: $(pwd)"
                        java -version
                        mvn -version
                        node -v
                        npm -v
                        jmeter -v | head -n 3
                    '''
                }
            }
        }

        stage('Backend Dependency Installation') {
            steps {
                dir("${PROJECT_DIR}/backend") {
                    sh 'npm install'
                }
            }
        }

        stage('Frontend Dependency Installation') {
            steps {
                dir("${PROJECT_DIR}/frontend") {
                    sh 'npm install'
                }
            }
        }

        stage('Frontend Production Build') {
            steps {
                dir("${PROJECT_DIR}/frontend") {
                    sh 'npm run lint && npm run build'
                }
            }
        }

        stage('Start Local Test Servers') {
            steps {
                dir("${PROJECT_DIR}") {
                    sh '''
                        mkdir -p .jenkins-pids
                        if ! lsof -i :5001 >/dev/null 2>&1; then
                          nohup node backend/server.js > .jenkins-pids/backend.log 2>&1 &
                          echo $! > .jenkins-pids/backend.pid
                          for i in $(seq 1 20); do
                            if lsof -i :5001 >/dev/null 2>&1; then break; fi
                            sleep 1
                          done
                        fi
                        if ! lsof -i :5174 >/dev/null 2>&1; then
                          (cd frontend && exec npx vite --bypass-lock --host 127.0.0.1 --port 5174) > .jenkins-pids/frontend.log 2>&1 &
                          echo $! > .jenkins-pids/frontend.pid
                          for i in $(seq 1 20); do
                            if lsof -i :5174 >/dev/null 2>&1; then break; fi
                            sleep 1
                          done
                        fi
                    '''
                }
            }
        }

        stage('Selenium TestNG Execution') {
            when {
                expression { params.RUN_SELENIUM }
            }
            steps {
                dir("${PROJECT_DIR}/automation/selenium") {
                    sh 'mvn clean test -Dheadless=true -DbaseUrl=http://127.0.0.1:5174'
                }
            }
        }

        stage('Cypress E2E Execution') {
            when {
                expression { params.RUN_CYPRESS }
            }
            steps {
                dir("${PROJECT_DIR}/automation/cypress") {
                    sh 'unset ELECTRON_RUN_AS_NODE && CAMPUSCARE_BASE_URL=http://127.0.0.1:5174 npm run cy:run'
                }
            }
        }

        stage('JMeter API Performance Test') {
            when {
                expression { params.RUN_JMETER }
            }
            steps {
                dir("${PROJECT_DIR}") {
                    sh '''
                        rm -rf reports/jmeter-html reports/jmeter-results.jtl
                        jmeter -n \
                          -t automation/jmeter/CampusCare_Performance_Test.jmx \
                          -Jthreads=${JMETER_THREADS} \
                          -Jrampup=${JMETER_RAMPUP} \
                          -Jloops=${JMETER_LOOPS} \
                          -l reports/jmeter-results.jtl \
                          -e -o reports/jmeter-html
                        node automation/jmeter/custom-report/generate-data.mjs
                    '''
                }
            }
        }

        stage('Publish Test Reports') {
            steps {
                dir("${PROJECT_DIR}") {
                    sh '''
                        mkdir -p "${WORKSPACE}/reports-junit"
                        cp -f automation/selenium/target/surefire-reports/junitreports/*.xml "${WORKSPACE}/reports-junit/" 2>/dev/null || true
                    '''
                    junit allowEmptyResults: true, testResults: 'reports-junit/*.xml'
                }
            }
        }

        stage('Archive Build Artifacts') {
            steps {
                dir("${PROJECT_DIR}") {
                    sh '''
                        mkdir -p "${WORKSPACE}/archived-artifacts/selenium" "${WORKSPACE}/archived-artifacts/jmeter"
                        cp -R automation/selenium/target/surefire-reports/* "${WORKSPACE}/archived-artifacts/selenium/" 2>/dev/null || true
                        cp -R reports/* "${WORKSPACE}/archived-artifacts/jmeter/" 2>/dev/null || true
                    '''
                    archiveArtifacts artifacts: 'archived-artifacts/**', allowEmptyArchive: true
                }
            }
        }
    }

    post {
        always {
            dir("${PROJECT_DIR}") {
                sh '''
                    if [ -f .jenkins-pids/frontend.pid ]; then kill $(cat .jenkins-pids/frontend.pid) 2>/dev/null || true; fi
                    if [ -f .jenkins-pids/backend.pid ]; then kill $(cat .jenkins-pids/backend.pid) 2>/dev/null || true; fi
                    rm -rf .jenkins-pids
                '''
            }
        }
    }
}
