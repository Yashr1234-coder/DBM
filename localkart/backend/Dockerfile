FROM eclipse-temurin:17-jdk-jammy
ARG JAR_FILE=target/localkart-backend-0.0.1.jar
COPY ${JAR_FILE} app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
