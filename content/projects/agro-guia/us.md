# Agro Guia

**Agro Guia** is a system designed to centralize and organize service requests made by farmers to the municipality’s Department of Agriculture. The solution allows the registration of rural producers, their addresses, responsible technicians, system users, and service requests, enabling better control, traceability, and data generation about the services provided, especially in rural areas.

## Project Context and Origin

The project began during a hackathon held in my city, organized by the college where I study. The challenges presented at the event were proposed by the local government and distributed among the participating teams through a random draw.

Due to the extremely limited time available in the competition — starting on Friday at 10:00 PM and with the final presentation on Saturday at 8:00 PM — only a **proof of concept (POC)** was developed. At that stage, the focus was exclusively on the frontend, without implementing a dedicated backend. The application was built using **ReactJS**, with **ViteJS** as the build tool, and **Supabase** for data persistence.

Although the project did not win the hackathon, the experience was extremely valuable. A few days after the event, during a conversation with a professor, we learned that the Department of Agriculture had become aware of the project and showed interest in the proposal. As a result, a meeting was scheduled to present the solution using the same POC developed during the competition.

During this meeting, several real-world needs and improvement points were identified, which motivated the evolution of the project and the start of a more structured development process, focused on effectively meeting the municipality’s demands.

## Motivation and Business Problem

I live in a region in the interior of Paraná, Brazil, where agriculture is the main driver of the local economy. In the municipality where I live alone, there are more than **2,500 farmers**, and the Department of Agriculture frequently needs to carry out on-site services in rural properties.

The main issue identified is that **there is no formal control over these services**:  
there are no records of what was done, whether the issue was resolved, or consolidated data to generate reports or provide transparency to the population.

Given this scenario, we decided to evolve the system beyond an academic project. The idea became to structure Agro Guia as a product, open a company, and offer the solution to municipalities in the region. Considering that the city where I live is the largest in the region and still lacks any kind of control system, it is very likely that smaller municipalities face the same problem.

## Backend Development Kickoff

After gathering the initial requirements, I started the backend development. **NestJS** was chosen for several reasons.

At the time of writing this article, I have around **5 years of experience in software development**. I worked as a **full stack developer for about 1 year**, but since then I have been working primarily with **React on the frontend**. Since I had been away from backend development for some time, I decided to choose a **Node.js-based** technology due to ecosystem familiarity, but one that is also **strongly opinionated**, enforcing best practices and a well-defined architecture.

Another decisive factor was NestJS’s comprehensive documentation, which perfectly meets the project’s needs and helps prevent the codebase from turning into an architectural “frankenstein” due to the lack of clear standards.

As nothing had yet been fully validated with potential clients — the Departments of Agriculture of municipalities in the region — development started with the basics, as initially agreed:

- Municipality registration
- User registration
- Farmer registration
- Address registration
- Technician registration
- Service request registration

## Delivery Planning

The system development was divided into incremental deliveries.

### First Delivery — Core Operations

The first delivery includes the essential registrations:

- Technicians
- Users
- Farmers
- Farmer addresses
- Service requests

The permission system was designed around **functionalities**, not fixed roles. This means it is possible to define exactly which screens and actions each user can access, such as permissions A, B, or C for a given feature.

Service requests can be created by both department users and technicians. Farmers **do not open service requests directly** in this first phase. This decision was made for several reasons:

- Avoid requests outside the department’s scope
- Reduce noise and unnecessary information
- Prevent operational overload
- Simplify training (training around 20 department employees is far more feasible than supporting 2,500 farmers, many of whom are elderly)

In practice, farmers contact the department via **WhatsApp**, as they already do today. The attendant then registers the service request in the system, linking:

- Category
- Title
- Description
- Attachments (images)
- Responsible technician

Technicians have access only to the service requests assigned to them. From there, they can:

- Schedule the service
- Start the service request
- Add attachments and comments
- Finalize the service by describing what was done
- Indicate whether the issue was resolved or not

Technicians can also create service requests themselves; in this case, the request is automatically assigned to them.

### Second Delivery — Reports and Communication

After the first version is implemented and running in production, the second delivery will focus on:

- Management reports
- Dashboards
- Heat maps
- Service indicators

In addition, an integration with **WhatsApp** is planned, allowing farmers to receive a copy of all updates related to their service request, serving as a record and proof of the service performed.

### Third Delivery — Direct Requests by Farmers

The third phase aims to create a flow in which **farmers can open service requests directly**, eliminating the need for an intermediary and reducing the workload of department employees.

## Frontend, Mobile, and Validation Strategy

For the web frontend, **ViteJS** was chosen due to its fast setup, performance, and my familiarity with the tool. For the UI, **TailwindCSS** and **Shadcn/UI** are being used to provide an initial visual identity, even though the final color palette and design system have not yet been fully defined.

At the moment, all initial screens are ready and awaiting the first presentation at the **incubator**, where the project will be integrated into a program called **Sandbox**. This program aims to test solutions within the municipality for up to one year using real data. During this period, costs are covered by us, with the possibility of being contracted at the end of the process.

This strategy was considered extremely positive, as it allows us to validate the system in the largest municipality in the region and use it as a **success case** to expand to other cities.

On the mobile side, the application will be used exclusively by **technicians**, with an **offline-first** approach, since most services take place in areas without network coverage. **React Native** was chosen because it is cross-platform, closely aligned with the React ecosystem, and represents my first hands-on experience with mobile development.

## Current Status

So far, all the stages described above have been developed or are currently in progress. As the project evolves, this article will be updated with learnings, scope changes, and decisions made throughout the process.

## Technologies Used

- NestJS
- TypeScript
- Prisma
- Docker
- React
- ViteJS
- TailwindCSS
- Shadcn/UI
- React Native
