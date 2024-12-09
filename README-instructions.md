# CS500 Final Project
1. Repository
    - https://github.com/CSE-316-Software-Development/final-project-caroline-forrest/ 

2. Render URL
    - https://final-project-caroline-forrest-client.onrender.com/ (Frontend; start here)
    - https://final-project-caroline-forrest-server.onrender.com/ (Backend)

3. Testing
    - Cypress
        - Navigate to the server directory and run ```npm install``` and ```npm start``` to ensure dependencies exist and server is running
        - Navigate to the client directory and run ```npm install``` and ```npm start``` to ensure dependencies exist and front-end is running
        - From a separate terminal tab, navigate to the client directory and run ```npx cypress run cypress/e2e/``` to run the entire e2e suite of tests.
    - Jest
        - Navigate to the server directory and run ```npm install``` and ```npm start``` to ensure dependencies exist and server is running
        - Navigate to the client directory and run ```npm install``` and ```npm start``` to ensure dependencies exist and front-end is running
        - From a separate temrinal tab, navigate to the server directory and run ```npx jest run /tests/``` to run the entire jest suite of tests.
        - Alternatively, running the ```npx jest run /tests/ --coverage``` command will run the suite with coverage
        - Why JEST tests dont have 100% coverage:
            - We generated the coverage report and thought it'd be better to focus on higher priority items in the assignment. Given that the coverage was 10% of 60 points out of 200 points (total of 6 points). It'd take us hours to cover every possible edge case. We could have also possibly found more tests/edge cases or needed to change some while developing the project, which is why we saved code test coverage to the end of the project.
    - codeQL
        - Navigate to the project directory and run this command in the terminal to create the codeql database ```../<path-to-local-codeql> database create ./semmle/project-db```
        - Once the database is created run this command to generate the codeql report ```../<path-to-local-codeql> database analyze ./semmle/project-db --format="sarif-latest" --output ./report.sarif```
        - The report should now exists as 'report.sarif' at the top level directory of the proejct
        - *Note* A report should also already be included in the repo in the reports directory alongside the coverage report for the jest tests

4. Scripts
    - For the purpose of testing the mongo database locally we have two scripts described below, run them within the server directory:
        - ```npx ts-node populate_db mongodb://127.0.0.1:27017/fake_so```
        - ```npx ts-node remove_db mongodb://127.0.0.1:27017/fake_so```