# DB Factory API

**DB Factory API** is a REST-based application designed to automatically provision isolated database instances on demand.
It serves as a backend service for CI/CD pipelines, manual testing, or performance testing with large datasets.

---

## 🎯 Project Vision

The goal is to allow developers and testers to request a fully prepared database instance through a single API call.
The application handles the entire lifecycle — from spinning up a new database container to running migrations and preparing the schema.

---

## ⚙️ Core Concept

1. **REST API Request**
   A client (for example, a CI/CD pipeline) sends a request specifying the database engine, version, and optional configuration such as the desired number of rows per table.

2. **Database Provisioning**
   The service launches a new isolated database instance (e.g., in Docker) with the requested configuration and returns connection credentials.

3. **Schema Initialization**
   Provided Flyway migration scripts are applied to initialize the database schema.

4. **Data Population (Next Step)**
   The next planned feature will allow the service to automatically inspect the schema, detect data types and foreign key relationships, and populate the database with generated mock data.

5. **Lifecycle Management**
   Each database instance can have a defined time-to-live (TTL) or can be manually destroyed through an API call once testing is complete.

---

## 💡 Use Cases

* Automated integration tests in CI/CD pipelines
* Performance and load testing
* Manual testing with realistic database structures
* Temporary environments for feature validation

---

## 🚀 Future Enhancements

* **Smart data seeding:** automatic generation of mock data based on column types and comments
* **Foreign key–aware population:** respecting table dependencies during data insertion
* **Multiple engine support:** PostgreSQL, MySQL, MongoDB
* **Web dashboard:** for managing and inspecting running database instances

---

## 🧩 Example Workflow

1. `POST /db/create` → creates a new database instance
2. `POST /db/migrate` → runs Flyway migrations
3. `GET /db/info` → retrieves connection details
4. `DELETE /db/:id` → removes the database instance

---

## 🧠 Summary

DB Factory API acts as a **database sandbox automation layer**, eliminating the need for manual setup during development and testing.
It simplifies test environment management by providing ephemeral, ready-to-use databases through a simple REST interface.
