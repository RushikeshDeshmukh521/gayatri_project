# Data Flow Diagram (DFD) - Bakery Management System

## Level 0 DFD (Context Diagram)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]
    P((Bakery Management System))

    C -->|Register/Login, Browse, Order, Review| P
    P -->|Auth Status, Product List, Order Updates| C

    A -->|Manage Products, Orders, Reviews| P
    P -->|Dashboard Data, Management Results| A
~~~

## Level 1 DFD (Major Processes)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]

    P1((1.0 User Authentication))
    P2((2.0 Product Management))
    P3((3.0 Order Management))
    P4((4.0 Review Management))

    D1[(D1 Users)]
    D2[(D2 Products)]
    D3[(D3 Orders)]
    D4[(D4 Reviews)]

    C -->|Register/Login Data| P1
    P1 -->|Profile/Auth Response| C
    P1 <--> D1

    C -->|View Products Request| P2
    P2 -->|Product Catalog| C
    A -->|Add/Update/Delete Product| P2
    P2 -->|Product Operation Result| A
    P2 <--> D2

    C -->|Place Order, View My Orders| P3
    P3 -->|Order Confirmation/History| C
    A -->|Update Order Status, View All Orders| P3
    P3 -->|Order Reports/Status Result| A
    P3 <--> D3
    P3 -->|Read Product Info| D2
    P3 -->|Read User Info| D1

    C -->|Submit Review, View Product Reviews| P4
    P4 -->|Review Submission/Approved Reviews| C
    A -->|Approve/Reject/Reply Review| P4
    P4 -->|Moderation Result| A
    P4 <--> D4
    P4 -->|Read Product Info| D2
    P4 -->|Read User Info| D1
~~~

## Level 2 DFD (Merged Detailed View: 1.0 to 4.0)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]

    D1[(D1 Users)]
    D2[(D2 Products)]
    D3[(D3 Orders)]
    D4[(D4 Reviews)]

    P11((1.1 Validate Registration))
    P12((1.2 Create User Account))
    P13((1.3 Validate Login))
    P14((1.4 Generate JWT Response))
    P15((1.5 Fetch Profile))

    P21((2.1 Fetch Catalog))
    P22((2.2 Filter/Sort Products))
    P23((2.3 Add Product))
    P24((2.4 Update Product))
    P25((2.5 Delete Product))

    P31((3.1 Validate Order))
    P32((3.2 Calculate and Store Order))
    P33((3.3 Fetch User Orders))
    P34((3.4 Fetch All Orders))
    P35((3.5 Update Order Status))

    P41((4.1 Validate Review))
    P42((4.2 Save Pending Review))
    P43((4.3 Fetch Approved Reviews))
    P44((4.4 Moderate Review))

    C -->|Register Data| P11
    P11 --> P12
    P11 -->|Validation Error| C
    P12 -->|Check/Insert User| D1
    P12 -->|Registration Result| C

    C -->|Login Data| P13
    A -->|Admin Login Data| P13
    P13 -->|Read User| D1
    P13 -->|Invalid Credentials| C
    P13 -->|Invalid Credentials| A
    P13 --> P14
    P14 -->|JWT + Role| C
    P14 -->|JWT + Role| A

    C -->|Profile Request| P15
    A -->|Profile Request| P15
    P15 -->|Read Profile| D1
    P15 -->|Profile Response| C
    P15 -->|Profile Response| A

    C -->|Browse Products| P21
    P21 -->|Read Products| D2
    P21 --> P22
    P22 -->|Catalog Response| C

    A -->|Create Product| P23
    P23 -->|Insert Product| D2
    P23 -->|Create Result| A

    A -->|Edit Product| P24
    P24 -->|Read/Update Product| D2
    P24 -->|Update Result| A

    A -->|Delete Product| P25
    P25 -->|Delete Product| D2
    P25 -->|Delete Result| A

    C -->|Place Order| P31
    P31 --> P32
    P31 -->|Validation Error| C
    P32 -->|Read User Context| D1
    P32 -->|Read Product Context| D2
    P32 -->|Store Order| D3
    P32 -->|Order Confirmation| C

    C -->|My Orders| P33
    P33 -->|Read by userId| D3
    P33 -->|Order History| C

    A -->|All Orders| P34
    P34 -->|Read Orders| D3
    P34 -->|Read User Info| D1
    P34 -->|All Orders Result| A

    A -->|Update Order Status| P35
    P35 -->|Update Status| D3
    P35 -->|Status Update Result| A

    C -->|Submit Review| P41
    P41 --> P42
    P41 -->|Validation Error| C
    P42 -->|Check Product| D2
    P42 -->|Store Pending Review| D4
    P42 -->|Reference User| D1
    P42 -->|Submit Result| C

    C -->|View Product Reviews| P43
    P43 -->|Read Approved Reviews| D4
    P43 -->|Read User Name| D1
    P43 -->|Reviews List| C

    A -->|Moderate Review| P44
    P44 -->|Update Status/Reply| D4
    P44 -->|Moderation Result| A
~~~

## Level 2 DFD (Detailed: 1.0 User Authentication)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]

    P11((1.1 Validate Registration Input))
    P12((1.2 Create User Account))
    P13((1.3 Validate Login Credentials))
    P14((1.4 Generate JWT + Session Response))
    P15((1.5 Fetch Authenticated Profile))

    D1[(D1 Users)]

    C -->|Name, Email, Password| P11
    P11 -->|Validated Registration Data| P12
    P11 -->|Validation Error| C
    P12 -->|Check Duplicate Email| D1
    P12 -->|Insert New User (role=user)| D1
    P12 -->|Registration Success| C

    C -->|Email, Password| P13
    A -->|Admin Email, Password| P13
    P13 -->|Read User by Email| D1
    P13 -->|Invalid Credentials| C
    P13 -->|Invalid Credentials| A
    P13 -->|Authenticated User| P14

    P14 -->|JWT + User Role| C
    P14 -->|JWT + User Role| A

    C -->|Profile Request with Token| P15
    A -->|Profile Request with Token| P15
    P15 -->|Read User Profile| D1
    P15 -->|Current User Profile| C
    P15 -->|Current User Profile| A
~~~

## Level 2 DFD (Detailed: 2.0 Product Management)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]

    P21((2.1 Fetch Product Catalog))
    P22((2.2 Filter/Sort Products))
    P23((2.3 Add New Product))
    P24((2.4 Update Existing Product))
    P25((2.5 Delete Product))

    D2[(D2 Products)]

    C -->|Browse Products Request| P21
    P21 -->|Read Products| D2
    P21 -->|Raw Product List| P22
    P22 -->|Filtered Catalog| C

    A -->|New Product Data| P23
    P23 -->|Validation Error| A
    P23 -->|Insert Product| D2
    P23 -->|Create Result| A

    A -->|Product ID + Updated Fields| P24
    P24 -->|Check Product Exists| D2
    P24 -->|Update Product Record| D2
    P24 -->|Update Result| A

    A -->|Product ID| P25
    P25 -->|Delete Product Record| D2
    P25 -->|Delete Result| A
~~~

## Level 2 DFD (Detailed: 3.0 Order Management)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]

    P31((3.1 Validate Order Input))
    P32((3.2 Calculate & Store Order))
    P33((3.3 Fetch User Orders))
    P34((3.4 Fetch All Orders Admin))
    P35((3.5 Update Order Status))

    D1[(D1 Users)]
    D2[(D2 Products)]
    D3[(D3 Orders)]

    C -->|Items, Total, Fulfillment Type| P31
    P31 -->|Validated Order Data| P32
    P31 -->|Validation Error| C

    P32 -->|Store New Order| D3
    P32 -->|Order Created Response| C
    P32 -->|Verify User| D1
    P32 -->|Verify Product/Price Context| D2

    C -->|My Orders Request| P33
    P33 -->|Read by userId| D3
    P33 -->|Order History| C

    A -->|All Orders Request| P34
    P34 -->|Read All Orders| D3
    P34 -->|Join User Info| D1
    P34 -->|All Orders with User Data| A

    A -->|Order ID + New Status| P35
    P35 -->|Update Status| D3
    P35 -->|Updated Order Result| A
~~~

## Level 2 DFD (Detailed: 4.0 Review Management)
~~~mermaid
flowchart LR
    C[Customer]
    A[Admin]

    P41((4.1 Validate Review))
    P42((4.2 Save Pending Review))
    P43((4.3 Fetch Approved Reviews))
    P44((4.4 Moderate Review))

    D1[(D1 Users)]
    D2[(D2 Products)]
    D4[(D4 Reviews)]

    C -->|Product ID, Rating, Comment| P41
    P41 -->|Validation Error| C
    P41 -->|Valid Review Data| P42

    P42 -->|Check Product Exists| D2
    P42 -->|Store Pending Review| D4
    P42 -->|Submitted Message| C
    P42 -->|Reference User| D1

    C -->|Get Product Reviews| P43
    P43 -->|Read Approved Reviews| D4
    P43 -->|Join User Name| D1
    P43 -->|Approved Reviews List| C

    A -->|Review ID, Status, Reply| P44
    P44 -->|Update Review Status/Reply| D4
    P44 -->|Moderation Result| A
~~~

## Data Stores Mapping
- D1 Users -> users table
- D2 Products -> products table
- D3 Orders -> orders table
- D4 Reviews -> reviews table

## ERD (User and Admin)
~~~mermaid
erDiagram
    USERS {
        INT id PK
        VARCHAR name
        VARCHAR email UK
        VARCHAR password
        ENUM role "user|admin"
        DATETIME createdAt
        DATETIME updatedAt
    }

    CUSTOMER {
        INT userId PK, FK
        ENUM role "user"
    }

    ADMIN {
        INT userId PK, FK
        ENUM role "admin"
    }

    PRODUCTS {
        INT id PK
        VARCHAR name
        ENUM category
        DECIMAL price
        VARCHAR weight
        VARCHAR image_url
        ENUM dietary_type
        BOOLEAN is_bestseller
        DATETIME createdAt
        DATETIME updatedAt
    }

    ORDERS {
        INT id PK
        INT userId FK
        DECIMAL total_price
        ENUM status "Pending|Success|Failed"
        ENUM fulfillment_type "Delivery|Pickup|Dine-In"
        JSON items
        DATETIME createdAt
        DATETIME updatedAt
    }

    REVIEWS {
        INT id PK
        INT userId FK
        INT productId FK
        INT rating
        TEXT comment
        ENUM status "Pending|Approved|Rejected"
        TEXT reply
        DATETIME createdAt
        DATETIME updatedAt
    }

    USERS ||--o| CUSTOMER : role_is_user
    USERS ||--o| ADMIN : role_is_admin

    CUSTOMER ||--o{ ORDERS : places
    CUSTOMER ||--o{ REVIEWS : writes
    PRODUCTS ||--o{ REVIEWS : receives

    ADMIN ||--o{ PRODUCTS : manages
    ADMIN ||--o{ ORDERS : updates_status
    ADMIN ||--o{ REVIEWS : moderates

%% CUSTOMER and ADMIN are role-based views of USERS.
%% Physical table remains USERS with role enum.
~~~
