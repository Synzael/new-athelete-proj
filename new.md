Directory structure:
└── synzael-new-app-for-athletes/
    ├── README.md
    ├── commit.bat
    ├── commit.sh
    ├── deploy_server_do.sh
    ├── deploy_web.sh
    ├── Dockerfile
    ├── lerna.json
    ├── LICENSE
    ├── mock.sql
    ├── ormconfig.json
    ├── package.json
    ├── postinstall.sh
    ├── Procfile
    ├── tslint.json
    ├── .dockerignore
    ├── .env.example
    └── packages/
        ├── app/
        │   ├── app.json
        │   ├── App.tsx
        │   ├── package.json
        │   ├── rn-cli.config.js
        │   ├── tsconfig.json
        │   ├── .babelrc
        │   ├── .watchmanconfig
        │   └── src/
        │       ├── apollo.ts
        │       ├── index.tsx
        │       ├── modules/
        │       │   ├── listing/
        │       │   │   ├── create/
        │       │   │   │   └── CreateListingConnector.tsx
        │       │   │   └── find/
        │       │   │       └── FindListingsConnector.tsx
        │       │   ├── login/
        │       │   │   ├── LoginConnector.tsx
        │       │   │   └── ui/
        │       │   │       └── LoginView.tsx
        │       │   ├── me/
        │       │   │   └── Me.tsx
        │       │   ├── register/
        │       │   │   ├── RegisterConnector.tsx
        │       │   │   └── ui/
        │       │   │       └── RegisterView.tsx
        │       │   └── shared/
        │       │       ├── CheckboxGroupField.tsx
        │       │       ├── constants.ts
        │       │       ├── InputField.tsx
        │       │       └── PictureField.tsx
        │       └── routes/
        │           └── index.tsx
        ├── common/
        │   ├── package.json
        │   ├── tsconfig.json
        │   ├── tslint.json
        │   └── src/
        │       ├── apiClient.ts
        │       ├── index.ts
        │       └── yupSchemas/
        │           ├── athlete.ts
        │           ├── rating.ts
        │           ├── stat.ts
        │           └── user.ts
        ├── controller/
        │   ├── gen-types.sh
        │   ├── package.json
        │   ├── schema.json
        │   ├── tsconfig.json
        │   ├── tslint.json
        │   └── src/
        │       ├── index.ts
        │       ├── schemaTypes.ts
        │       ├── modules/
        │       │   ├── auth/
        │       │   │   └── AuthRoute.tsx
        │       │   ├── ChangePasswordController/
        │       │   │   └── index.tsx
        │       │   ├── CreateAthleteController/
        │       │   │   └── index.tsx
        │       │   ├── CreateListing/
        │       │   │   └── index.tsx
        │       │   ├── CreateMessage/
        │       │   │   └── index.tsx
        │       │   ├── FindListings/
        │       │   │   └── index.tsx
        │       │   ├── ForgotPasswordController/
        │       │   │   └── index.tsx
        │       │   ├── GetRatingBreakdownController/
        │       │   │   └── index.tsx
        │       │   ├── LoginController/
        │       │   │   └── index.tsx
        │       │   ├── LogoutController/
        │       │   │   └── index.tsx
        │       │   ├── RegisterController/
        │       │   │   └── index.tsx
        │       │   ├── SearchAthletesController/
        │       │   │   └── index.tsx
        │       │   ├── SearchListings/
        │       │   │   └── index.tsx
        │       │   ├── UpdateListing/
        │       │   │   └── index.tsx
        │       │   ├── ViewAthleteController/
        │       │   │   └── index.tsx
        │       │   ├── ViewListing/
        │       │   │   └── index.tsx
        │       │   └── ViewMessages/
        │       │       └── index.tsx
        │       ├── types/
        │       │   └── NormalizedErrorMap.ts
        │       └── utils/
        │           └── normalizeErrors.ts
        ├── server/
        │   ├── README.md
        │   ├── ormconfig.json
        │   ├── package.json
        │   ├── tsconfig.json
        │   ├── tslint.json
        │   ├── .env.example
        │   └── src/
        │       ├── constants.ts
        │       ├── index.ts
        │       ├── middleware.ts
        │       ├── redis.ts
        │       ├── shield.ts
        │       ├── startServer.ts
        │       ├── __tests__/
        │       │   ├── integration/
        │       │   │   ├── athletes.test.ts
        │       │   │   └── auth.test.ts
        │       │   └── unit/
        │       │       └── services/
        │       │           └── rating.service.test.ts
        │       ├── controllers/
        │       │   ├── athletes.controller.ts
        │       │   ├── auth.controller.ts
        │       │   └── ratings.controller.ts
        │       ├── entity/
        │       │   ├── Athlete.ts
        │       │   ├── Listing.ts
        │       │   ├── Message.ts
        │       │   ├── PerformanceStat.ts
        │       │   ├── User.ts
        │       │   └── Video.ts
        │       ├── loaders/
        │       │   └── UserLoader.ts
        │       ├── middleware/
        │       │   ├── auth.middleware.ts
        │       │   ├── errorHandler.middleware.ts
        │       │   ├── role.middleware.ts
        │       │   └── validation.middleware.ts
        │       ├── migration/
        │       │   ├── 1531437372575-ListingTable.ts
        │       │   ├── 1531437838812-ListingUser.ts
        │       │   └── 1531438091342-ListingUser.ts
        │       ├── modules/
        │       │   ├── date/
        │       │   │   ├── resolvers.ts
        │       │   │   └── schema.graphql
        │       │   ├── listing/
        │       │   │   ├── create/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   ├── delete/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   ├── find/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   ├── search/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   ├── shared/
        │       │   │   │   └── processUpload.ts
        │       │   │   ├── update/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   └── view/
        │       │   │       ├── resolvers.ts
        │       │   │       └── schema.graphql
        │       │   ├── message/
        │       │   │   ├── create/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   ├── find/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   ├── newMessage/
        │       │   │   │   ├── resolvers.ts
        │       │   │   │   └── schema.graphql
        │       │   │   └── shared/
        │       │   │       └── constants.ts
        │       │   ├── shared/
        │       │   │   └── isAuthenticated.ts
        │       │   └── user/
        │       │       ├── forgotPassword/
        │       │       │   ├── errorMessages.ts
        │       │       │   ├── forgotPassword.test.ts
        │       │       │   ├── resolvers.ts
        │       │       │   └── schema.graphql
        │       │       ├── login/
        │       │       │   ├── errorMessages.ts
        │       │       │   ├── login.test.ts
        │       │       │   ├── resolvers.ts
        │       │       │   └── schema.graphql
        │       │       ├── logout/
        │       │       │   ├── logout.test.ts
        │       │       │   ├── resolvers.ts
        │       │       │   └── schema.graphql
        │       │       ├── me/
        │       │       │   ├── me.test.ts
        │       │       │   ├── middleware.ts
        │       │       │   ├── resolvers.ts
        │       │       │   └── schema.graphql
        │       │       ├── register/
        │       │       │   ├── createConfirmEmailLink.test.ts
        │       │       │   ├── createConfirmEmailLink.ts
        │       │       │   ├── errorMessages.ts
        │       │       │   ├── register.test.ts
        │       │       │   ├── resolvers.ts
        │       │       │   └── schema.graphql
        │       │       └── shared/
        │       │           ├── Error.graphql
        │       │           └── User.graphql
        │       ├── routes/
        │       │   ├── confirmEmail.test.ts
        │       │   ├── confirmEmail.ts
        │       │   └── api/
        │       │       └── v1/
        │       │           ├── athletes.routes.ts
        │       │           ├── auth.routes.ts
        │       │           ├── index.ts
        │       │           └── ratings.routes.ts
        │       ├── scripts/
        │       │   └── createTypes.ts
        │       ├── services/
        │       │   └── rating.service.ts
        │       ├── testUtils/
        │       │   ├── callSetup.js
        │       │   ├── createTestConn.ts
        │       │   └── setup.ts
        │       ├── types/
        │       │   ├── graphql-utils.ts
        │       │   ├── merge-graphql-schemas.d.ts
        │       │   ├── rate-limit-redis.d.ts
        │       │   └── schema.d.ts
        │       └── utils/
        │           ├── createForgotPasswordLink.ts
        │           ├── createMiddleware.ts
        │           ├── createTypeormConn.ts
        │           ├── forgotPasswordLockAccount.ts
        │           ├── formatYupError.ts
        │           ├── genSchema.ts
        │           ├── removeAllUsersSessions.ts
        │           ├── sendEmail.ts
        │           └── TestClient.ts
        └── web/
            ├── images.d.ts
            ├── package.json
            ├── tsconfig.json
            ├── tsconfig.prod.json
            ├── tsconfig.test.json
            ├── tslint.json
            ├── .env.development
            ├── .env.production
            ├── public/
            │   ├── _redirects
            │   ├── index.html
            │   └── manifest.json
            └── src/
                ├── apollo.ts
                ├── index.css
                ├── index.tsx
                ├── registerServiceWorker.ts
                ├── tsconfig.json
                ├── modules/
                │   ├── athlete/
                │   │   ├── directory/
                │   │   │   └── AthleteDirectory.tsx
                │   │   └── profile/
                │   │       └── AthleteProfile.tsx
                │   ├── changePassword/
                │   │   ├── ChangePasswordConnector.tsx
                │   │   └── ui/
                │   │       └── ChangePasswordView.tsx
                │   ├── forgotPassword/
                │   │   ├── ForgotPasswordConnector.tsx
                │   │   └── ui/
                │   │       └── ForgotPasswordView.tsx
                │   ├── listing/
                │   │   ├── create/
                │   │   │   └── CreateListingConnector.tsx
                │   │   ├── delete/
                │   │   │   └── DemoDelete.tsx
                │   │   ├── edit/
                │   │   │   └── EditListingConnector.tsx
                │   │   ├── find/
                │   │   │   └── FindListingsConnector.tsx
                │   │   ├── messages/
                │   │   │   ├── InputBar.tsx
                │   │   │   └── MessageConnector.tsx
                │   │   ├── shared/
                │   │   │   ├── ListingForm.tsx
                │   │   │   └── ui/
                │   │   │       ├── Page1.tsx
                │   │   │       ├── Page2.tsx
                │   │   │       └── Page3.tsx
                │   │   └── view/
                │   │       └── ViewListingConnector.tsx
                │   ├── login/
                │   │   ├── LoginConnector.tsx
                │   │   └── ui/
                │   │       └── LoginView.tsx
                │   ├── logout/
                │   │   ├── CallLogout.tsx
                │   │   └── index.tsx
                │   ├── register/
                │   │   ├── RegisterConnector.tsx
                │   │   └── ui/
                │   │       └── RegisterView.tsx
                │   ├── shared/
                │   │   ├── DropzoneField.tsx
                │   │   ├── geo.css
                │   │   ├── InputField.tsx
                │   │   ├── LocationField.tsx
                │   │   └── TagField.tsx
                │   └── TextPage/
                │       └── index.tsx
                └── routes/
                    └── index.tsx


Files Content:

(Files content cropped to 300k characters, download full ingest to see more)
================================================
FILE: README.md
================================================
# Athlete Recruiting & NIL Showcase Platform

A comprehensive digital recruiting and NIL (Name, Image, Likeness) showcase platform for athletes. Think of it like 247Sports + Instagram + NIL marketplace, but simpler.

## What It Does

The platform does three things:
1. **Collects athlete information** - Comprehensive profiles with stats, videos, and social media
2. **Turns that information into a 1-5 star rating** - Transparent, weighted algorithm
3. **Shows those ratings to colleges and brands** - Searchable directory with filters

## Features

### For Athletes
- Create comprehensive profiles with personal info, sports data, and media
- Automatic star rating (1-5 stars) based on weighted performance metrics
- View detailed rating breakdown showing why they got their score
- Showcase performance stats and highlight videos
- Control profile visibility (public/private)

### For Coaches & Brands
- Search athletes by sport, star rating, location, graduation year
- View detailed athlete profiles and rating breakdowns
- Filter and sort to find the right prospects
- Access performance stats and highlight videos

### User Roles
- **Athlete** - Create and manage their own profile
- **Coach** - Search and view athlete profiles
- **Brand** - Discover athletes for NIL opportunities
- **Admin** - Manage all profiles, override ratings

## Star Rating System

The platform uses a transparent, weighted rating algorithm:

| Component | Weight | Description |
|-----------|--------|-------------|
| Performance | 40% | On-field/court performance metrics |
| Physical | 20% | Physical attributes and measurables |
| Academic | 15% | Academic standing and eligibility |
| Social | 15% | Social media presence and NIL potential |
| Evaluation | 10% | Coach and scout evaluations |

### Star Ratings
| Score | Stars | Tier Label |
|-------|-------|------------|
| 90-100 | 5.0 ⭐⭐⭐⭐⭐ | Elite NIL Prospect |
| 80-89 | 4.5 ⭐⭐⭐⭐½ | Power 5 Ready |
| 70-79 | 4.0 ⭐⭐⭐⭐ | D1 Potential |
| 60-69 | 3.5 ⭐⭐⭐½ | High D1/Mid-Major |
| 50-59 | 3.0 ⭐⭐⭐ | Solid College Athlete |
| 40-49 | 2.5 ⭐⭐½ | D2/D3 Prospect |
| 30-39 | 2.0 ⭐⭐ | Developmental |
| 20-29 | 1.5 ⭐½ | Emerging Talent |
| 0-19 | 1.0 ⭐ | Early Stage |

## Tech Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js (REST API)
- **Database**: PostgreSQL with TypeORM
- **Cache/Sessions**: Redis
- **Authentication**: Express sessions with bcrypt

### Frontend
- **Web**: React.js with TypeScript
- **Mobile**: React Native with Expo
- **UI Library**: Ant Design
- **HTTP Client**: Axios
- **Forms**: Formik with Yup validation

### Testing
- **Backend**: Jest + Supertest
- **Frontend**: React Testing Library

## Project Structure

```
packages/
├── server/          # Express REST API backend
│   ├── src/
│   │   ├── entity/          # TypeORM entities (User, Athlete, etc.)
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Business logic (rating, etc.)
│   │   ├── middleware/      # Auth, validation, etc.
│   │   └── __tests__/       # Unit & integration tests
│   └── ...
├── web/             # React.js website
│   ├── src/
│   │   ├── modules/         # Feature-based components
│   │   │   └── athlete/     # Athlete directory, profile, etc.
│   │   └── routes/          # React Router setup
│   └── ...
├── app/             # React Native mobile app
├── controller/      # Shared UI logic (controllers)
└── common/          # Shared code (validation, API client)
```

## API Endpoints

### Authentication
```
POST   /api/v1/auth/register        # Register new user
POST   /api/v1/auth/login           # Login
POST   /api/v1/auth/logout          # Logout
GET    /api/v1/auth/me              # Get current user
POST   /api/v1/auth/forgot-password # Request password reset
POST   /api/v1/auth/reset-password  # Reset with token
```

### Athletes
```
GET    /api/v1/athletes             # List athletes (with filters)
GET    /api/v1/athletes/search      # Search athletes
GET    /api/v1/athletes/me/profile  # Get my athlete profile
GET    /api/v1/athletes/:id         # Get athlete by ID
POST   /api/v1/athletes             # Create athlete profile
PUT    /api/v1/athletes/:id         # Update athlete
DELETE /api/v1/athletes/:id         # Delete athlete
```

### Ratings
```
GET    /api/v1/ratings/:athleteId/breakdown  # Get rating breakdown
PUT    /api/v1/ratings/:athleteId            # Update rating components
POST   /api/v1/ratings/calculate/:athleteId  # Recalculate (admin)
```

## Installation

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- Redis (v6+)
- Yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/athlete-recruiting-platform.git
cd athlete-recruiting-platform
```

2. **Install dependencies**
```bash
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example packages/server/.env
# Edit .env with your values
```

4. **Set up PostgreSQL**
```bash
# Create database
createdb athlete_db

# Connect and enable UUID extension
psql athlete_db
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
\q
```

5. **Start Redis**
```bash
redis-server
```

6. **Build shared packages**
```bash
cd packages/common && yarn build
cd ../controller && yarn build
```

7. **Start the server**
```bash
cd packages/server
yarn start
```

8. **Start the web app (in another terminal)**
```bash
cd packages/web
yarn start
```

## Running Tests

### Backend Tests
```bash
cd packages/server

# Run all tests
yarn test

# Run with coverage
yarn test:coverage

# Run specific test file
yarn test rating.service.test
yarn test auth.test
yarn test athletes.test
```

### Frontend Tests
```bash
cd packages/web
yarn test
```

## Environment Variables

See `.env.example` for all available configuration options:

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production/test) | development |
| `PORT` | Server port | 4000 |
| `FRONTEND_HOST` | Frontend URL for CORS | http://localhost:3000 |
| `DATABASE_*` | PostgreSQL connection settings | - |
| `REDIS_URL` | Redis connection URL | redis://localhost:6379 |
| `SESSION_SECRET` | Secret for session encryption | - |
| `SPARKPOST_API_KEY` | Email service API key | - |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

### Phase 2 (Planned)
- [ ] Sport-specific rating weights
- [ ] Rating trend tracking over time
- [ ] Coach evaluations and endorsements
- [ ] Advanced search with saved filters
- [ ] Email notifications

### Phase 3 (NIL Marketplace)
- [ ] NIL valuation score
- [ ] Brand deal listings
- [ ] Commission tracking
- [ ] Payment processing

### Phase 4 (AI & Analytics)
- [ ] AI-powered growth projections
- [ ] School fit modeling
- [ ] Regional dominance scores
- [ ] Comparative analytics

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Originally based on [fullstack-graphql-airbnb-clone](https://github.com/benawad/fullstack-graphql-airbnb-clone) by Ben Awad
- Transformed from GraphQL to REST API architecture
- Enhanced with athlete recruiting and NIL features



================================================
FILE: commit.bat
================================================
@echo off
REM Commit script for Athlete Recruiting & NIL Showcase Platform transformation
REM This script stages all changes and commits them to git

echo ============================================
echo  Athlete Recruiting Platform - Commit Script
echo ============================================
echo.

REM Check if we're in a git repository
git rev-parse --git-dir >nul 2>&1
if errorlevel 1 (
    echo ERROR: Not a git repository!
    exit /b 1
)

echo Current branch:
git branch --show-current
echo.

echo Checking git status...
git status --short
echo.

REM Ask for confirmation
set /p confirm="Do you want to stage and commit all changes? (y/n): "
if /i not "%confirm%"=="y" (
    echo Commit cancelled.
    exit /b 0
)

echo.
echo Staging all changes...
git add -A

echo.
echo Creating commit...
git commit -m "Transform GraphQL Airbnb clone to REST API Athlete Recruiting Platform" -m "Major Changes:" -m "- Replaced GraphQL with Express REST API" -m "- Added Athlete, PerformanceStat, and Video entities" -m "- Implemented weighted star rating system (1-5 stars)" -m "- Added user roles: ATHLETE, COACH, BRAND, ADMIN" -m "- Created comprehensive API endpoints for athletes, ratings, auth" -m "- Added middleware: auth, role-based access, validation, error handling" -m "- Converted frontend controllers from Apollo/GraphQL to Axios/REST" -m "- Created AthleteDirectory and AthleteProfile UI components" -m "- Added rating.service.ts with weighted algorithm" -m "- Created .env.example and updated README.md" -m "" -m "API Endpoints:" -m "- POST/GET /api/v1/auth/* (register, login, logout, password reset)" -m "- GET/POST/PUT/DELETE /api/v1/athletes/* (CRUD + search)" -m "- GET/PUT/POST /api/v1/ratings/* (rating breakdown, update, recalculate)" -m "" -m "Rating Algorithm:" -m "- Performance: 40%%" -m "- Physical: 20%%" -m "- Academic: 15%%" -m "- Social: 15%%" -m "- Evaluation: 10%%"

if errorlevel 1 (
    echo.
    echo ERROR: Commit failed!
    exit /b 1
)

echo.
echo ============================================
echo  Commit successful!
echo ============================================
echo.

echo Latest commit:
git log -1 --oneline
echo.

set /p push="Do you want to push to remote? (y/n): "
if /i "%push%"=="y" (
    echo Pushing to remote...
    git push
    if errorlevel 1 (
        echo ERROR: Push failed!
        exit /b 1
    )
    echo Push successful!
) else (
    echo.
    echo To push later, run: git push
)

echo.
echo Done!



================================================
FILE: commit.sh
================================================
#!/bin/bash
# Commit script for Athlete Recruiting & NIL Showcase Platform transformation
# This script stages all changes and commits them to git

echo "============================================"
echo " Athlete Recruiting Platform - Commit Script"
echo "============================================"
echo ""

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "ERROR: Not a git repository!"
    exit 1
fi

echo "Current branch:"
git branch --show-current
echo ""

echo "Checking git status..."
git status --short
echo ""

# Ask for confirmation
read -p "Do you want to stage and commit all changes? (y/n): " confirm
if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
    echo "Commit cancelled."
    exit 0
fi

echo ""
echo "Staging all changes..."
git add -A

echo ""
echo "Creating commit..."
git commit -m "Transform GraphQL Airbnb clone to REST API Athlete Recruiting Platform" \
    -m "Major Changes:" \
    -m "- Replaced GraphQL with Express REST API" \
    -m "- Added Athlete, PerformanceStat, and Video entities" \
    -m "- Implemented weighted star rating system (1-5 stars)" \
    -m "- Added user roles: ATHLETE, COACH, BRAND, ADMIN" \
    -m "- Created comprehensive API endpoints for athletes, ratings, auth" \
    -m "- Added middleware: auth, role-based access, validation, error handling" \
    -m "- Converted frontend controllers from Apollo/GraphQL to Axios/REST" \
    -m "- Created AthleteDirectory and AthleteProfile UI components" \
    -m "- Added rating.service.ts with weighted algorithm" \
    -m "- Created .env.example and updated README.md" \
    -m "" \
    -m "API Endpoints:" \
    -m "- POST/GET /api/v1/auth/* (register, login, logout, password reset)" \
    -m "- GET/POST/PUT/DELETE /api/v1/athletes/* (CRUD + search)" \
    -m "- GET/PUT/POST /api/v1/ratings/* (rating breakdown, update, recalculate)" \
    -m "" \
    -m "Rating Algorithm:" \
    -m "- Performance: 40%" \
    -m "- Physical: 20%" \
    -m "- Academic: 15%" \
    -m "- Social: 15%" \
    -m "- Evaluation: 10%"

if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Commit failed!"
    exit 1
fi

echo ""
echo "============================================"
echo " Commit successful!"
echo "============================================"
echo ""

echo "Latest commit:"
git log -1 --oneline
echo ""

read -p "Do you want to push to remote? (y/n): " push
if [[ "$push" =~ ^[Yy]$ ]]; then
    echo "Pushing to remote..."
    git push
    if [ $? -ne 0 ]; then
        echo "ERROR: Push failed!"
        exit 1
    fi
    echo "Push successful!"
else
    echo ""
    echo "To push later, run: git push"
fi

echo ""
echo "Done!"



================================================
FILE: deploy_server_do.sh
================================================
#! /bin/bash
yarn build:server
heroku container:push --app=calm-citadel-25445 web
heroku container:release --app=calm-citadel-25445 web
# docker build -t benawad/abb:latest .
# docker push benawad/abb:latest
# ssh root@167.99.11.233 "docker pull benawad/abb:latest && docker tag benawad/abb:latest dokku/abb:latest && dokku tags:deploy abb latest"


================================================
FILE: deploy_web.sh
================================================
#! /bin/bash
yarn build:web
netlify deploy


================================================
FILE: Dockerfile
================================================
FROM node

WORKDIR /abb

COPY ./package.json .
COPY ./packages/server/package.json ./packages/server/
COPY ./packages/common/package.json ./packages/common/

RUN npm i -g yarn
RUN yarn install --production

COPY ./packages/server/dist ./packages/server/dist
COPY ./packages/common/dist ./packages/common/dist
COPY ./packages/server/.env.prod ./packages/server/.env
COPY ./packages/server/.env.example ./packages/server/
COPY ./ormconfig.json .

WORKDIR ./packages/server

ENV NODE_ENV production

EXPOSE 4000

CMD ["node", "dist/index.js"]


================================================
FILE: lerna.json
================================================
{
  "lerna": "2.11.0",
  "packages": ["packages/*"],
  "npmClient": "yarn",
  "useWorkspaces": true,
  "version": "0.0.0"
}



================================================
FILE: LICENSE
================================================
MIT License

Copyright (c) 2019 Ben Awad

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.



================================================
FILE: mock.sql
================================================
insert into listings (id, name, category, "pictureUrl", description, price, beds, guests, latitude, longitude, amenities, "userId") values ('ed110dda-0f42-4e20-b43e-8d7f5f869048', 'Buzzbean', 'condo', 'http://dummyimage.com/138x113.png/ff4444/ffffff', 'lacinia nisi venenatis tristique', 423, 3, 4, 24.0527442, -74.5302159, '{}', '21c31c50-9627-4cca-ae66-35be19ef2c7b');


================================================
FILE: ormconfig.json
================================================
[
  {
    "name": "production",
    "type": "postgres",
    "synchronize": true,
    "logging": true
  },
  {
    "name": "development",
    "type": "postgres",
    "host": "localhost",
    "port": 5432,
    "username": "postgres",
    "password": "postgres",
    "database": "graphql-ts-server-boilerplate",
    "synchronize": true,
    "logging": true,
    "entities": ["src/entity/**/*.ts"],
    "migrations": ["src/migration/**/*.ts"],
    "subscribers": ["src/subscriber/**/*.ts"],
    "cli": {
      "entitiesDir": "src/entity",
      "migrationsDir": "src/migration",
      "subscribersDir": "src/subscriber"
    }
  },
  {
    "name": "test",
    "type": "postgres",
    "host": "localhost",
    "port": 5432,
    "username": "postgres",
    "password": "postgres",
    "database": "graphql-ts-server-boilerplate-test",
    "synchronize": true,
    "logging": false,
    "dropSchema": true,
    "entities": ["src/entity/**/*.ts"],
    "migrations": ["src/migration/**/*.ts"],
    "subscribers": ["src/subscriber/**/*.ts"],
    "cli": {
      "entitiesDir": "src/entity",
      "migrationsDir": "src/migration",
      "subscribersDir": "src/subscriber"
    }
  }
]



================================================
FILE: package.json
================================================
{
  "private": true,
  "scripts": {
    "postinstall": "./postinstall.sh",
    "build:server": "lerna run build --scope={@abb/common,@abb/server}",
    "build:web": "lerna run build --scope={@abb/common,@abb/controller,@abb/web}"
  },
  "workspaces": {
    "packages": [
      "packages/*"
    ],
    "nohoist": [
      "**/rimraf",
      "**/rimraf/**",
      "**/react-native-elements",
      "**/react-native-elements/**",
      "**/react-native",
      "**/react-native/**",
      "**/expo",
      "**/expo/**",
      "**/react-native-typescript-transformer",
      "**/react-native-typescript-transformer/**",
      "**/metro-bundler-config-yarn-workspaces",
      "**/metro-bundler-config-yarn-workspaces/**"
    ]
  },
  "devDependencies": {
    "lerna": "^2.11.0"
  }
}



================================================
FILE: postinstall.sh
================================================
#! /bin/bash
if [ -z "$SKIP_POSTINSTALL" ]; then
    yarn run build:server
else
    echo "skipping postinstall"
fi



================================================
FILE: Procfile
================================================
web: cd packages/server && node dist/server/src/index.js


================================================
FILE: tslint.json
================================================
{
  "defaultSeverity": "error",
  "extends": ["tslint:latest", "tslint-config-prettier"],
  "jsRules": {},
  "rules": {
    "no-console": false,
    "member-access": false,
    "object-literal-sort-keys": false,
    "ordered-imports": false,
    "interface-name": false,
    "no-submodule-imports": false,
    "jsx-no-lambda": false
  },
  "rulesDirectory": []
}



================================================
FILE: .dockerignore
================================================
*
!./package.json
!./packages/server/package.json
!./packages/common/package.json
!./packages/server/dist
!./packages/common/dist
!./packages/server/.env.prod
!./packages/server/.env.example
!./ormconfig.json


================================================
FILE: .env.example
================================================
# ===========================================
# Athlete Recruiting & NIL Showcase Platform
# Environment Configuration
# ===========================================

# Server Configuration
NODE_ENV=development
PORT=4000

# Frontend URL (for CORS and email links)
FRONTEND_HOST=http://localhost:3000

# Database Configuration
# PostgreSQL connection
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=athlete_db
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password_here

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_URL=redis://localhost:6379

# Session Configuration
# IMPORTANT: Generate a secure random string (32+ characters)
# Run: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
SESSION_SECRET=your_super_secret_session_key_here_make_it_long_and_random

# Email Configuration (choose one)
# Option 1: SparkPost
SPARKPOST_API_KEY=your_sparkpost_api_key_here

# Option 2: Nodemailer/SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password_here

# API URL for Frontend (React app)
REACT_APP_API_URL=http://localhost:4000/api/v1

# ===========================================
# Production Settings (when deploying)
# ===========================================
# NODE_ENV=production
# PORT=4000
# FRONTEND_HOST=https://your-domain.com
# DATABASE_URL=postgresql://user:pass@host:5432/dbname
# REDIS_URL=redis://user:pass@host:6379
# SESSION_SECRET=very_long_random_production_secret



================================================
FILE: packages/app/app.json
================================================
{
  "expo": {
    "name": "ts-app",
    "description": "This project is really great.",
    "slug": "ts-app",
    "privacy": "public",
    "sdkVersion": "27.0.0",
    "platforms": ["ios", "android"],
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "updates": {
      "fallbackToCacheTimeout": 0
    },
    "assetBundlePatterns": ["**/*"],
    "ios": {
      "supportsTablet": true
    },
    "ignoreNodeModulesValidation": true,
    "packagerOpts": {
      "config": "rn-cli.config.js",
      "projectRoots": "",
      "sourceExts": ["ts", "tsx"],
      "transformer": "node_modules/react-native-typescript-transformer/index.js"
    }
  }
}



================================================
FILE: packages/app/App.tsx
================================================
import App from "./src/index";

export default App;



================================================
FILE: packages/app/package.json
================================================
{
  "name": "@abb/app",
  "version": "1.0.0",
  "main": "node_modules/expo/AppEntry.js",
  "private": true,
  "dependencies": {
    "@abb/common": "1.0.0",
    "@abb/controller": "1.0.0",
    "apollo-cache-inmemory": "^1.2.5",
    "apollo-client": "^2.3.5",
    "apollo-link-http": "^1.5.4",
    "apollo-upload-client": "^8.1.0",
    "expo": "^27.0.1",
    "formik": "^0.11.11",
    "graphql": "^0.13.2",
    "graphql-tag": "^2.9.2",
    "react": "16.3.1",
    "react-apollo": "^2.1.7",
    "react-native": "https://github.com/expo/react-native/archive/sdk-27.0.0.tar.gz",
    "react-native-elements": "1.0.0-beta5",
    "react-router-native": "^4.3.0"
  },
  "devDependencies": {
    "@types/apollo-upload-client": "^8.1.0",
    "@types/expo": "^27.0.0",
    "@types/react": "^16.3.17",
    "@types/react-native": "^0.55.17",
    "@types/react-router-native": "^4.2.3",
    "exp": "^56.0.0",
    "metro-bundler-config-yarn-workspaces": "^1.0.3",
    "react-native-typescript-transformer": "^1.2.9",
    "typescript": "^3.0.3"
  },
  "scripts": {
    "start": "exp start --offline",
    "ios": "exp ios",
    "android": "exp android"
  }
}



================================================
FILE: packages/app/rn-cli.config.js
================================================
const getConfig = require("metro-bundler-config-yarn-workspaces");
const path = require("path");

module.exports = getConfig(__dirname, {
  nodeModules: path.join(__dirname, "../..")
});



================================================
FILE: packages/app/tsconfig.json
================================================
{
  "compilerOptions": {
    "target": "es5",
    "module": "commonjs",
    "jsx": "react-native",
    "lib": ["es6", "esnext.asynciterable"],
    "strict": true,
    "esModuleInterop": true,
    "rootDir": "src",
    "forceConsistentCasingInFileNames": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "suppressImplicitAnyIndexErrors": true,
    "noUnusedLocals": true,
    "skipLibCheck": true,
    "baseUrl": "..",
    "paths": {
      "@abb/*": ["./*/src"]
    }
  }
}



================================================
FILE: packages/app/.babelrc
================================================
{
  "presets": ["babel-preset-expo"],
  "env": {
    "development": {
      "plugins": ["transform-react-jsx-source"]
    }
  }
}



================================================
FILE: packages/app/.watchmanconfig
================================================
{}



================================================
FILE: packages/app/src/apollo.ts
================================================
import { ApolloClient } from "apollo-client";
import { InMemoryCache } from "apollo-cache-inmemory";
import { createUploadLink } from "apollo-upload-client";
import { Platform } from "react-native";

const host =
  Platform.OS === "ios" ? "http://localhost:4000" : "http://10.0.2.2:4000";

export const client = new ApolloClient({
  link: createUploadLink({
    uri: host
  }),
  cache: new InMemoryCache()
});



================================================
FILE: packages/app/src/index.tsx
================================================
import * as React from "react";
import { ApolloProvider } from "react-apollo";
import { Routes } from "./routes";
import { client } from "./apollo";

export default class App extends React.PureComponent {
  render() {
    return (
      <ApolloProvider client={client}>
        <Routes />
      </ApolloProvider>
    );
  }
}



================================================
FILE: packages/app/src/modules/listing/create/CreateListingConnector.tsx
================================================
import * as React from "react";
import { Formik, Field, FormikActions } from "formik";
import { withCreateListing, WithCreateListing } from "@abb/controller";
import { RouteComponentProps } from "react-router-native";
import { Text, View, ScrollView } from "react-native";
import { Button } from "react-native-elements";
import { InputField } from "../../shared/InputField";
import { CheckboxGroupField } from "../../shared/CheckboxGroupField";
import { PictureField } from "../../shared/PictureField";

interface FormValues {
  picture: null;
  name: string;
  category: string;
  description: string;
  price: string;
  beds: string;
  guests: string;
  latitude: string;
  longitude: string;
  amenities: string[];
}

class C extends React.PureComponent<
  RouteComponentProps<{}> & WithCreateListing
> {
  submit = async (
    { price, beds, guests, latitude, longitude, ...values }: FormValues,
    { setSubmitting }: FormikActions<FormValues>
  ) => {
    console.log(values);
    await this.props.createListing({
      ...values,
      price: parseInt(price, 10),
      beds: parseInt(beds, 10),
      guests: parseInt(guests, 10),
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude)
    });
    setSubmitting(false);
  };

  render() {
    return (
      <Formik<{}, FormValues>
        initialValues={{
          picture: null,
          name: "",
          category: "",
          description: "",
          price: "0",
          beds: "0",
          guests: "0",
          latitude: "0",
          longitude: "0",
          amenities: []
        }}
        onSubmit={this.submit}
      >
        {({ handleSubmit, values }) =>
          console.log(values) || (
            <ScrollView style={{ paddingHorizontal: 20, marginTop: 20 }}>
              <Text style={{ fontSize: 30, marginBottom: 10 }}>
                Create Listing
              </Text>
              <Field name="name" placeholder="Name" component={InputField} />
              <Field
                name="picture"
                title="pick a picture"
                component={PictureField as any}
              />
              <Field
                name="category"
                placeholder="Category"
                component={InputField}
              />
              <Field
                name="description"
                placeholder="Description"
                component={InputField}
              />
              <Field
                label="Price"
                name="price"
                placeholder="Price"
                component={InputField}
                keyboardType="numeric"
              />
              <Field
                label="Beds"
                name="beds"
                placeholder="Beds"
                component={InputField}
                keyboardType="numeric"
              />
              <Field
                label="Guests"
                name="guests"
                placeholder="Guests"
                component={InputField}
                keyboardType="numeric"
              />
              <Field
                label="Latitude"
                name="latitude"
                placeholder="Latitude"
                component={InputField}
                keyboardType="numeric"
              />
              <Field
                label="Longtitude"
                name="longitude"
                placeholder="Longitude"
                component={InputField}
                keyboardType="numeric"
              />
              <Field
                name="amenities"
                options={["pool", "basketball court", "soccer field", "yard"]}
                component={CheckboxGroupField as any}
              />
              <Button onPress={handleSubmit} title="save listing" />
            </ScrollView>
          )
        }
      </Formik>
    );
  }
}

export const CreateListingConnector = withCreateListing(C);



================================================
FILE: packages/app/src/modules/listing/find/FindListingsConnector.tsx
================================================
import * as React from "react";
import { Card, Slider } from "react-native-elements";
import {
  Text,
  Button,
  TextInput,
  SafeAreaView,
  View,
  FlatList
} from "react-native";
import { SearchListings } from "@abb/controller";

interface State {
  name: string;
  guests: number;
  beds: number;
}

export class FindListingsConnector extends React.PureComponent<{}, State> {
  state = {
    name: "",
    guests: 1,
    beds: 1
  };

  render() {
    const { name, guests, beds } = this.state;
    return (
      <React.Fragment>
        <SafeAreaView />
        <TextInput
          style={{ fontSize: 20, width: "100%" }}
          placeholder="search..."
          onChangeText={text => this.setState({ name: text })}
          value={name}
        />
        <View style={{ alignItems: "stretch", justifyContent: "center" }}>
          <Slider
            value={guests}
            onValueChange={value => this.setState({ guests: value })}
            step={1}
            maximumValue={5}
          />
          <Text>Guests: {guests}</Text>
        </View>
        <View style={{ alignItems: "stretch", justifyContent: "center" }}>
          <Slider
            value={beds}
            onValueChange={value => this.setState({ beds: value })}
            step={1}
            maximumValue={5}
          />
          <Text>Beds: {beds}</Text>
        </View>
        <SearchListings variables={{ input: { name }, limit: 5, offset: 0 }}>
          {({ listings, hasMoreListings, loadMore }) => (
            <FlatList
              ListFooterComponent={() =>
                hasMoreListings ? (
                  <Button title="load more" onPress={loadMore} />
                ) : (
                  <View />
                )
              }
              data={listings}
              keyExtractor={({ id }) => `${id}-flc`}
              renderItem={({ item: l }) => (
                <Card
                  title={l.name}
                  image={l.pictureUrl ? { uri: l.pictureUrl } : undefined}
                >
                  <Text style={{ marginBottom: 10 }}>
                    owner: {l.owner.email}
                  </Text>
                </Card>
              )}
            />
          )}
        </SearchListings>
      </React.Fragment>
    );
  }
}



================================================
FILE: packages/app/src/modules/login/LoginConnector.tsx
================================================
import * as React from "react";
import { LoginController } from "@abb/controller";
import { RouteComponentProps } from "react-router-native";
// import { SecureStore } from "expo";

import { LoginView } from "./ui/LoginView";
// import { SID_KEY } from "../shared/constants";

export class LoginConnector extends React.PureComponent<
  RouteComponentProps<{}>
> {
  // saveSessionId = (sid: string) => {
  //   SecureStore.setItemAsync(SID_KEY, sid);
  // };

  onFinish = () => {
    this.props.history.push("/me");
  };

  render() {
    return (
      <LoginController>
        {({ submit }) => <LoginView onFinish={this.onFinish} submit={submit} />}
      </LoginController>
    );
  }
}



================================================
FILE: packages/app/src/modules/login/ui/LoginView.tsx
================================================
import * as React from "react";
import { withFormik, FormikErrors, FormikProps, Field } from "formik";
import { loginSchema } from "@abb/common";
import { View, Text } from "react-native";
import { Card, Button } from "react-native-elements";
import { InputField } from "../../shared/InputField";

interface FormValues {
  email: string;
  password: string;
}

interface Props {
  onFinish: () => void;
  submit: (values: FormValues) => Promise<FormikErrors<FormValues> | null>;
}

class C extends React.PureComponent<FormikProps<FormValues> & Props> {
  render() {
    const { handleSubmit } = this.props;
    return (
      <View
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center"
        }}
      >
        <Card>
          <Text style={{ fontSize: 30, marginBottom: 10 }}>Login</Text>
          <Field
            name="email"
            placeholder="Email"
            component={InputField}
            containerStyle={{ width: "100%" }}
            autoCapitalize="none"
          />
          <Field
            name="password"
            secureTextEntry={true}
            placeholder="Password"
            component={InputField}
            containerStyle={{ width: "100%" }}
            autoCapitalize="none"
          />
          <Button
            style={{ marginTop: 30 }}
            title="Submit"
            onPress={handleSubmit as any}
          />
        </Card>
      </View>
    );
  }
}

export const LoginView = withFormik<Props, FormValues>({
  validationSchema: loginSchema,
  mapPropsToValues: () => ({ email: "", password: "" }),
  handleSubmit: async (values, { props, setErrors }) => {
    const errors = await props.submit(values);
    if (errors) {
      return setErrors(errors);
    }

    props.onFinish();
  }
})(C);



================================================
FILE: packages/app/src/modules/me/Me.tsx
================================================
import * as React from "react";
import { Query } from "react-apollo";
import gql from "graphql-tag";
import { Text } from "react-native";

const meQuery = gql`
  {
    me {
      id
      email
    }
  }
`;

export class Me extends React.PureComponent {
  render() {
    return (
      <Query query={meQuery}>
        {({ data }) => {
          return <Text style={{ fontSize: 30 }}>{JSON.stringify(data)}</Text>;
        }}
      </Query>
    );
  }
}



================================================
FILE: packages/app/src/modules/register/RegisterConnector.tsx
================================================
import * as React from "react";
import { RegisterController } from "@abb/controller";
import { RegisterView } from "./ui/RegisterView";

export class RegisterConnector extends React.PureComponent {
  render() {
    return (
      <RegisterController>
        {({ submit }) => <RegisterView submit={submit} />}
      </RegisterController>
    );
  }
}



================================================
FILE: packages/app/src/modules/register/ui/RegisterView.tsx
================================================
import * as React from "react";
import { withFormik, FormikErrors, FormikProps, Field } from "formik";
import { validUserSchema } from "@abb/common";
import { View, Text } from "react-native";
import { Card, Button } from "react-native-elements";
import { InputField } from "../../shared/InputField";

interface FormValues {
  email: string;
  password: string;
}

interface Props {
  submit: (values: FormValues) => Promise<FormikErrors<FormValues> | null>;
}

class C extends React.PureComponent<FormikProps<FormValues> & Props> {
  render() {
    const { handleSubmit } = this.props;
    return (
      <View
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center"
        }}
      >
        <Card>
          <Text style={{ fontSize: 30, marginBottom: 10 }}>Register</Text>
          <Field
            name="email"
            placeholder="Email"
            component={InputField}
            containerStyle={{ width: "100%" }}
            autoCapitalize="none"
          />
          <Field
            name="password"
            secureTextEntry={true}
            placeholder="Password"
            component={InputField}
            containerStyle={{ width: "100%" }}
            autoCapitalize="none"
          />
          <Button
            style={{ marginTop: 30 }}
            title="Submit"
            onPress={handleSubmit as any}
          />
        </Card>
      </View>
    );
  }
}

export const RegisterView = withFormik<Props, FormValues>({
  validationSchema: validUserSchema,
  mapPropsToValues: () => ({ email: "", password: "" }),
  handleSubmit: async (values, { props, setErrors }) => {
    const errors = await props.submit(values);
    if (errors) {
      setErrors(errors);
    }
  }
})(C);



================================================
FILE: packages/app/src/modules/shared/CheckboxGroupField.tsx
================================================
import * as React from "react";
import { FieldProps } from "formik";
import { CheckBox } from "react-native-elements";

export class CheckboxGroupField extends React.Component<
  FieldProps<any> & {
    options: string[];
  }
> {
  onPress = (optionName: string, checked: boolean) => {
    const {
      field,
      form: { setFieldValue }
    } = this.props;
    if (checked) {
      setFieldValue(
        field.name,
        field.value.filter((x: string) => x !== optionName)
      );
    } else {
      // [...["pool", "asd"], "aasjdfklas"]
      // ["asdfa", "dafs", "addsfs"]
      setFieldValue(field.name, [...field.value, optionName]);
    }
  };

  render() {
    const {
      field: { value }, // { name, value, onChange, onBlur }
      options
    } = this.props;
    return (
      <React.Fragment>
        {options.map(option => {
          const checked = value.includes(option);
          return (
            <CheckBox
              key={option}
              title={option}
              checked={checked}
              onPress={() => this.onPress(option, checked)}
            />
          );
        })}
      </React.Fragment>
    );
  }
}



================================================
FILE: packages/app/src/modules/shared/constants.ts
================================================
export const SID_KEY = "abb-sid";



================================================
FILE: packages/app/src/modules/shared/InputField.tsx
================================================
import * as React from "react";
import { FieldProps } from "formik";
import { Input } from "react-native-elements";

const errStyle = {
  color: "red"
};

export class InputField extends React.Component<FieldProps<any>> {
  onChangeText = (text: string) => {
    const {
      form: { setFieldValue },
      field: { name }
    } = this.props;
    setFieldValue(name, text);
  };

  render() {
    const {
      field, // { name, value, onChange, onBlur }
      form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
      ...props
    } = this.props;
    const errorMsg = touched[field.name] && errors[field.name];
    return (
      <Input
        {...props}
        errorStyle={errStyle}
        errorMessage={errorMsg}
        onChangeText={this.onChangeText}
        value={field.value}
      />
    );
  }
}



================================================
FILE: packages/app/src/modules/shared/PictureField.tsx
================================================
import * as React from "react";
import { FieldProps } from "formik";
import { Button } from "react-native-elements";
import { ImagePicker, Permissions } from "expo";
import { ReactNativeFile } from "apollo-upload-client";

export class PictureField extends React.Component<
  FieldProps<any> & {
    title: string;
  }
> {
  onPress = async () => {
    const { status } = await Permissions.getAsync(Permissions.CAMERA_ROLL);
    if (status !== "granted") {
      await Permissions.askAsync(Permissions.CAMERA_ROLL);
    }
    const imageResult = await ImagePicker.launchImageLibraryAsync({});
    if (!imageResult.cancelled) {
      const file = new ReactNativeFile({
        uri: imageResult.uri,
        type: imageResult.type,
        name: "picture"
      });
      const {
        field: { name },
        form: { setFieldValue }
      } = this.props;
      setFieldValue(name, file);
    }
  };

  render() {
    const {
      field, // { name, value, onChange, onBlur }
      form: _, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
      ...props
    } = this.props;
    return <Button {...props} onPress={this.onPress} />;
  }
}



================================================
FILE: packages/app/src/routes/index.tsx
================================================
import * as React from "react";
import { NativeRouter, Route, Switch, Link } from "react-router-native";

import { RegisterConnector } from "../modules/register/RegisterConnector";
import { LoginConnector } from "../modules/login/LoginConnector";
import { Me } from "../modules/me/Me";
import { CreateListingConnector } from "../modules/listing/create/CreateListingConnector";
import { FindListingsConnector } from "../modules/listing/find/FindListingsConnector";
import { Icon } from "react-native-elements";
import { View, TouchableOpacity } from "react-native";

export const Routes = () => (
  <NativeRouter initialEntries={["/listing/find"]}>
    <Switch>
      <View style={{ flex: 1 }}>
        <Route exact={true} path="/register" component={RegisterConnector} />
        <Route exact={true} path="/login" component={LoginConnector} />
        <Route exact={true} path="/me" component={Me} />
        <Route
          exact={true}
          path="/listing/create"
          component={CreateListingConnector}
        />
        <Route
          exact={true}
          path="/listing/find"
          component={FindListingsConnector}
        />
        <View
          style={{
            height: 70,
            backgroundColor: "#f2f2f2",
            flexDirection: "row",
            justifyContent: "space-evenly",
            paddingTop: 10
          }}
        >
          <Link component={TouchableOpacity} to="/login">
            <Icon type="entypo" name="login" size={30} />
          </Link>
          <Link component={TouchableOpacity} to="/listing/create">
            <Icon name="add-circle" size={30} />
          </Link>
          <Link component={TouchableOpacity} to="/listing/find">
            <Icon name="list" size={30} />
          </Link>
        </View>
      </View>
    </Switch>
  </NativeRouter>
);



================================================
FILE: packages/common/package.json
================================================
{
  "name": "@abb/common",
  "version": "1.0.0",
  "main": "dist/index.js",
  "typings": "dist/index.d.ts",
  "license": "MIT",
  "scripts": {
    "build": "rimraf ./dist && tsc"
  },
  "devDependencies": {
    "@types/yup": "^0.24.6",
    "rimraf": "^2.6.2",
    "tslint": "^5.10.0",
    "tslint-config-prettier": "^1.13.0",
    "typescript": "^3.0.3"
  },
  "dependencies": {
    "axios": "^0.27.2",
    "yup": "^0.25.1"
  }
}



================================================
FILE: packages/common/tsconfig.json
================================================
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "lib": ["dom", "es6", "es2017", "esnext.asynciterable"],
    "sourceMap": true,
    "outDir": "./dist",
    "moduleResolution": "node",
    "declaration": true,

    "removeComments": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "allowSyntheticDefaultImports": false,
    "skipLibCheck": true,
    "baseUrl": "..",
    "paths": {
      "@abb/*": ["./*/src"]
    }
  },
  "exclude": ["node_modules"],
  "include": ["./src/**/*.tsx", "./src/**/*.ts"]
}



================================================
FILE: packages/common/tslint.json
================================================
{
  "extends": ["../../tslint.json"]
}



================================================
FILE: packages/common/src/apiClient.ts
================================================
import axios, { AxiosInstance, AxiosError } from "axios";

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:4000/api/v1",
  withCredentials: true, // Include cookies for session authentication
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth tokens or other headers here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    // Handle 401 Unauthorized - redirect to login
    if (error.response?.status === 401) {
      // Only redirect if we're in a browser environment
      if (typeof window !== "undefined") {
        // Don't redirect if we're already on login/register pages
        const path = window.location.pathname;
        if (!["/login", "/register"].includes(path)) {
          window.location.href = "/login";
        }
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.error("Permission denied:", error.response.data);
    }

    // Handle 500 Internal Server Error
    if (error.response?.status === 500) {
      console.error("Server error:", error.response.data);
    }

    return Promise.reject(error);
  }
);

export default apiClient;

// Helper function to handle API errors
export const handleApiError = (error: any) => {
  if (error.response) {
    // Server responded with error
    return {
      error: error.response.data.error || "An error occurred",
      errors: error.response.data.errors || [],
      status: error.response.status,
    };
  } else if (error.request) {
    // Request made but no response
    return {
      error: "No response from server. Please check your connection.",
      errors: [],
      status: 0,
    };
  } else {
    // Something else happened
    return {
      error: error.message || "An unexpected error occurred",
      errors: [],
      status: 0,
    };
  }
};



================================================
FILE: packages/common/src/index.ts
================================================
export * from "./yupSchemas/user";
export * from "./yupSchemas/athlete";
export * from "./yupSchemas/rating";
export * from "./yupSchemas/stat";
export { default as apiClient, handleApiError } from "./apiClient";



================================================
FILE: packages/common/src/yupSchemas/athlete.ts
================================================
import * as yup from "yup";

export const athleteSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(100, "First name must be at most 100 characters")
    .required("First name is required"),
  lastName: yup
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(100, "Last name must be at most 100 characters")
    .required("Last name is required"),
  primarySport: yup
    .string()
    .min(2, "Sport must be at least 2 characters")
    .max(50, "Sport must be at most 50 characters")
    .required("Primary sport is required"),
  dateOfBirth: yup.date().nullable(),
  bio: yup.string().max(1000, "Bio must be at most 1000 characters").nullable(),
  profilePictureUrl: yup.string().url("Must be a valid URL").nullable(),
  hometown: yup
    .string()
    .max(100, "Hometown must be at most 100 characters")
    .nullable(),
  highSchool: yup
    .string()
    .max(100, "High school must be at most 100 characters")
    .nullable(),
  college: yup
    .string()
    .max(100, "College must be at most 100 characters")
    .nullable(),
  graduationYear: yup
    .number()
    .integer()
    .min(1900)
    .max(2100)
    .nullable(),
  positions: yup.array().of(yup.string()).nullable(),
  heightFeet: yup
    .string()
    .max(50, "Height must be at most 50 characters")
    .nullable(),
  weight: yup.number().integer().min(50).max(500).nullable(),
  phoneNumber: yup
    .string()
    .max(100, "Phone number must be at most 100 characters")
    .nullable(),
  socialMediaLinks: yup.array().of(yup.string().url()).nullable(),
  isPublic: yup.boolean(),
});

export const updateAthleteSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(100, "First name must be at most 100 characters"),
  lastName: yup
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(100, "Last name must be at most 100 characters"),
  primarySport: yup
    .string()
    .min(2, "Sport must be at least 2 characters")
    .max(50, "Sport must be at most 50 characters"),
  dateOfBirth: yup.date().nullable(),
  bio: yup.string().max(1000, "Bio must be at most 1000 characters").nullable(),
  profilePictureUrl: yup.string().url("Must be a valid URL").nullable(),
  hometown: yup
    .string()
    .max(100, "Hometown must be at most 100 characters")
    .nullable(),
  highSchool: yup
    .string()
    .max(100, "High school must be at most 100 characters")
    .nullable(),
  college: yup
    .string()
    .max(100, "College must be at most 100 characters")
    .nullable(),
  graduationYear: yup
    .number()
    .integer()
    .min(1900)
    .max(2100)
    .nullable(),
  positions: yup.array().of(yup.string()).nullable(),
  heightFeet: yup
    .string()
    .max(50, "Height must be at most 50 characters")
    .nullable(),
  weight: yup.number().integer().min(50).max(500).nullable(),
  phoneNumber: yup
    .string()
    .max(100, "Phone number must be at most 100 characters")
    .nullable(),
  socialMediaLinks: yup.array().of(yup.string().url()).nullable(),
  isPublic: yup.boolean(),
});



================================================
FILE: packages/common/src/yupSchemas/rating.ts
================================================
import * as yup from "yup";

export const ratingSchema = yup.object().shape({
  performanceScore: yup
    .number()
    .min(0, "Performance score must be between 0 and 100")
    .max(100, "Performance score must be between 0 and 100")
    .required("Performance score is required"),
  physicalScore: yup
    .number()
    .min(0, "Physical score must be between 0 and 100")
    .max(100, "Physical score must be between 0 and 100")
    .required("Physical score is required"),
  academicScore: yup
    .number()
    .min(0, "Academic score must be between 0 and 100")
    .max(100, "Academic score must be between 0 and 100")
    .required("Academic score is required"),
  socialScore: yup
    .number()
    .min(0, "Social score must be between 0 and 100")
    .max(100, "Social score must be between 0 and 100")
    .required("Social score is required"),
  evaluationScore: yup
    .number()
    .min(0, "Evaluation score must be between 0 and 100")
    .max(100, "Evaluation score must be between 0 and 100")
    .required("Evaluation score is required"),
});

export const updateRatingSchema = yup.object().shape({
  performanceScore: yup
    .number()
    .min(0, "Performance score must be between 0 and 100")
    .max(100, "Performance score must be between 0 and 100"),
  physicalScore: yup
    .number()
    .min(0, "Physical score must be between 0 and 100")
    .max(100, "Physical score must be between 0 and 100"),
  academicScore: yup
    .number()
    .min(0, "Academic score must be between 0 and 100")
    .max(100, "Academic score must be between 0 and 100"),
  socialScore: yup
    .number()
    .min(0, "Social score must be between 0 and 100")
    .max(100, "Social score must be between 0 and 100"),
  evaluationScore: yup
    .number()
    .min(0, "Evaluation score must be between 0 and 100")
    .max(100, "Evaluation score must be between 0 and 100"),
});



================================================
FILE: packages/common/src/yupSchemas/stat.ts
================================================
import * as yup from "yup";

export const statSchema = yup.object().shape({
  statName: yup
    .string()
    .min(2, "Stat name must be at least 2 characters")
    .max(100, "Stat name must be at most 100 characters")
    .required("Stat name is required"),
  statValue: yup
    .string()
    .min(1, "Stat value is required")
    .max(50, "Stat value must be at most 50 characters")
    .required("Stat value is required"),
  unit: yup
    .string()
    .max(50, "Unit must be at most 50 characters")
    .nullable(),
  recordedDate: yup.date().nullable(),
  eventName: yup
    .string()
    .max(100, "Event name must be at most 100 characters")
    .nullable(),
});

export const updateStatSchema = yup.object().shape({
  statName: yup
    .string()
    .min(2, "Stat name must be at least 2 characters")
    .max(100, "Stat name must be at most 100 characters"),
  statValue: yup
    .string()
    .min(1, "Stat value is required")
    .max(50, "Stat value must be at most 50 characters"),
  unit: yup
    .string()
    .max(50, "Unit must be at most 50 characters")
    .nullable(),
  recordedDate: yup.date().nullable(),
  eventName: yup
    .string()
    .max(100, "Event name must be at most 100 characters")
    .nullable(),
});



================================================
FILE: packages/common/src/yupSchemas/user.ts
================================================
import * as yup from "yup";

export const emailNotLongEnough = "email must be at least 3 characters";
export const passwordNotLongEnough = "password must be at least 8 characters";
export const invalidEmail = "email must be a valid email";

export const registerPasswordValidation = yup
  .string()
  .min(8, passwordNotLongEnough)
  .max(255)
  .required();

export const validUserSchema = yup.object().shape({
  email: yup
    .string()
    .min(3, emailNotLongEnough)
    .max(255)
    .email(invalidEmail)
    .required(),
  password: registerPasswordValidation
});

const invalidLogin = "invalid login";

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .min(3, invalidLogin)
    .max(255, invalidLogin)
    .email(invalidLogin)
    .required(),
  password: yup
    .string()
    .min(1, invalidLogin)
    .max(255, invalidLogin)
    .required()
});

export const changePasswordSchema = yup.object().shape({
  newPassword: registerPasswordValidation
});



================================================
FILE: packages/controller/gen-types.sh
================================================
#! /bin/bash
apollo-codegen introspect-schema http://localhost:4000 --output schema.json
apollo-codegen generate src/**/*.tsx --schema schema.json --target ts-modern 


================================================
FILE: packages/controller/package.json
================================================
{
  "name": "@abb/controller",
  "version": "1.0.0",
  "main": "dist/index.js",
  "typings": "dist/index.d.ts",
  "license": "MIT",
  "scripts": {
    "build": "rimraf ./dist && tsc",
    "watch": "tsc --watch"
  },
  "dependencies": {
    "react": "^16.4.1",
    "react-dom": "^16.4.1",
    "react-router": "^4.3.1"
  },
  "devDependencies": {
    "@types/node": "^10.3.4",
    "@types/react": "^16.4.0",
    "@types/react-dom": "^16.0.6",
    "@types/react-router": "^4.0.29",
    "rimraf": "^2.6.2",
    "tslint": "^5.10.0",
    "tslint-config-prettier": "^1.13.0",
    "typescript": "^3.0.3"
  }
}



================================================
FILE: packages/controller/schema.json
================================================
{"queryType":{"name":"Query"},"mutationType":{"name":"Mutation"},"subscriptionType":{"name":"Subscription"},"types":[{"kind":"OBJECT","name":"Query","description":"","fields":[{"name":"findListings","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Listing","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"searchListings","description":"","args":[{"name":"input","description":"","type":{"kind":"INPUT_OBJECT","name":"SearchListingsInput","ofType":null},"defaultValue":null},{"name":"offset","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"defaultValue":null},{"name":"limit","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Listing","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"viewListing","description":"","args":[{"name":"id","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"OBJECT","name":"Listing","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"messages","description":"","args":[{"name":"listingId","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Message","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"me","description":"","args":[],"type":{"kind":"OBJECT","name":"User","ofType":null},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"Listing","description":"","fields":[{"name":"id","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"ID","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"name","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"category","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"description","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"price","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"beds","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"guests","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"latitude","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Float","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"longitude","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Float","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"amenities","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"pictureUrl","description":"","args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"owner","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"User","ofType":null}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"SCALAR","name":"ID","description":"The `ID` scalar type represents a unique identifier, often used to refetch an object or as key for a cache. The ID type appears in a JSON response as a String; however, it is not intended to be human-readable. When expected as an input type, any string (such as `\"4\"`) or integer (such as `4`) input value will be accepted as an ID.","fields":null,"inputFields":null,"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"SCALAR","name":"String","description":"The `String` scalar type represents textual data, represented as UTF-8 character sequences. The String type is most often used by GraphQL to represent free-form human-readable text.","fields":null,"inputFields":null,"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"SCALAR","name":"Int","description":"The `Int` scalar type represents non-fractional signed whole numeric values. Int can represent values between -(2^31) and 2^31 - 1. ","fields":null,"inputFields":null,"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"SCALAR","name":"Float","description":"The `Float` scalar type represents signed double-precision fractional values as specified by [IEEE 754](http://en.wikipedia.org/wiki/IEEE_floating_point). ","fields":null,"inputFields":null,"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"User","description":"","fields":[{"name":"id","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"ID","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"email","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"INPUT_OBJECT","name":"SearchListingsInput","description":"","fields":null,"inputFields":[{"name":"guests","description":"","type":{"kind":"SCALAR","name":"Int","ofType":null},"defaultValue":null},{"name":"beds","description":"","type":{"kind":"SCALAR","name":"Int","ofType":null},"defaultValue":null},{"name":"name","description":"","type":{"kind":"SCALAR","name":"String","ofType":null},"defaultValue":null}],"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"Message","description":"","fields":[{"name":"text","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"user","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"User","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"listingId","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"Mutation","description":"","fields":[{"name":"createListing","description":"","args":[{"name":"input","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"INPUT_OBJECT","name":"CreateListingInput","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"deleteListing","description":"","args":[{"name":"id","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"updateListing","description":"","args":[{"name":"listingId","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"input","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"INPUT_OBJECT","name":"UpdateListingInput","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"createMessage","description":"","args":[{"name":"message","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"INPUT_OBJECT","name":"MessageInput","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"sendForgotPasswordEmail","description":"","args":[{"name":"email","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"SCALAR","name":"Boolean","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"forgotPasswordChange","description":"","args":[{"name":"newPassword","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"key","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Error","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"login","description":"","args":[{"name":"email","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"password","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"LoginResponse","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"logout","description":"","args":[],"type":{"kind":"SCALAR","name":"Boolean","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"register","description":"","args":[{"name":"email","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"password","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Error","ofType":null}}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"INPUT_OBJECT","name":"CreateListingInput","description":"","fields":null,"inputFields":[{"name":"name","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"picture","description":"","type":{"kind":"SCALAR","name":"Upload","ofType":null},"defaultValue":null},{"name":"category","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"description","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"price","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"defaultValue":null},{"name":"beds","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"defaultValue":null},{"name":"guests","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Int","ofType":null}},"defaultValue":null},{"name":"latitude","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Float","ofType":null}},"defaultValue":null},{"name":"longitude","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Float","ofType":null}},"defaultValue":null},{"name":"amenities","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}}}},"defaultValue":null}],"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"SCALAR","name":"Upload","description":"","fields":null,"inputFields":null,"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"SCALAR","name":"Boolean","description":"The `Boolean` scalar type represents `true` or `false`.","fields":null,"inputFields":null,"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"INPUT_OBJECT","name":"UpdateListingInput","description":"","fields":null,"inputFields":[{"name":"name","description":"","type":{"kind":"SCALAR","name":"String","ofType":null},"defaultValue":null},{"name":"picture","description":"","type":{"kind":"SCALAR","name":"Upload","ofType":null},"defaultValue":null},{"name":"pictureUrl","description":"","type":{"kind":"SCALAR","name":"String","ofType":null},"defaultValue":null},{"name":"category","description":"","type":{"kind":"SCALAR","name":"String","ofType":null},"defaultValue":null},{"name":"description","description":"","type":{"kind":"SCALAR","name":"String","ofType":null},"defaultValue":null},{"name":"price","description":"","type":{"kind":"SCALAR","name":"Int","ofType":null},"defaultValue":null},{"name":"beds","description":"","type":{"kind":"SCALAR","name":"Int","ofType":null},"defaultValue":null},{"name":"guests","description":"","type":{"kind":"SCALAR","name":"Int","ofType":null},"defaultValue":null},{"name":"latitude","description":"","type":{"kind":"SCALAR","name":"Float","ofType":null},"defaultValue":null},{"name":"longitude","description":"","type":{"kind":"SCALAR","name":"Float","ofType":null},"defaultValue":null},{"name":"amenities","description":"","type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}}},"defaultValue":null}],"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"INPUT_OBJECT","name":"MessageInput","description":"","fields":null,"inputFields":[{"name":"text","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null},{"name":"listingId","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"interfaces":null,"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"Error","description":"","fields":[{"name":"path","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"message","description":"","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"LoginResponse","description":"","fields":[{"name":"errors","description":"","args":[],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Error","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"sessionId","description":"","args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"Subscription","description":"","fields":[{"name":"newMessage","description":"","args":[{"name":"listingId","description":"","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"defaultValue":null}],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"Message","ofType":null}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"__Schema","description":"A GraphQL Schema defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, as well as the entry points for query, mutation, and subscription operations.","fields":[{"name":"types","description":"A list of all types supported by this server.","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Type","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"queryType","description":"The type that query operations will be rooted at.","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Type","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"mutationType","description":"If this server supports mutation, the type that mutation operations will be rooted at.","args":[],"type":{"kind":"OBJECT","name":"__Type","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"subscriptionType","description":"If this server support subscription, the type that subscription operations will be rooted at.","args":[],"type":{"kind":"OBJECT","name":"__Type","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"directives","description":"A list of all directives supported by this server.","args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Directive","ofType":null}}}},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"__Type","description":"The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.\n\nDepending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name and description, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.","fields":[{"name":"kind","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"ENUM","name":"__TypeKind","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"name","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"description","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"fields","description":null,"args":[{"name":"includeDeprecated","description":null,"type":{"kind":"SCALAR","name":"Boolean","ofType":null},"defaultValue":"false"}],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Field","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"interfaces","description":null,"args":[],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Type","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"possibleTypes","description":null,"args":[],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Type","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"enumValues","description":null,"args":[{"name":"includeDeprecated","description":null,"type":{"kind":"SCALAR","name":"Boolean","ofType":null},"defaultValue":"false"}],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__EnumValue","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"inputFields","description":null,"args":[],"type":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__InputValue","ofType":null}}},"isDeprecated":false,"deprecationReason":null},{"name":"ofType","description":null,"args":[],"type":{"kind":"OBJECT","name":"__Type","ofType":null},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"ENUM","name":"__TypeKind","description":"An enum describing what kind of type a given `__Type` is.","fields":null,"inputFields":null,"interfaces":null,"enumValues":[{"name":"SCALAR","description":"Indicates this type is a scalar.","isDeprecated":false,"deprecationReason":null},{"name":"OBJECT","description":"Indicates this type is an object. `fields` and `interfaces` are valid fields.","isDeprecated":false,"deprecationReason":null},{"name":"INTERFACE","description":"Indicates this type is an interface. `fields` and `possibleTypes` are valid fields.","isDeprecated":false,"deprecationReason":null},{"name":"UNION","description":"Indicates this type is a union. `possibleTypes` is a valid field.","isDeprecated":false,"deprecationReason":null},{"name":"ENUM","description":"Indicates this type is an enum. `enumValues` is a valid field.","isDeprecated":false,"deprecationReason":null},{"name":"INPUT_OBJECT","description":"Indicates this type is an input object. `inputFields` is a valid field.","isDeprecated":false,"deprecationReason":null},{"name":"LIST","description":"Indicates this type is a list. `ofType` is a valid field.","isDeprecated":false,"deprecationReason":null},{"name":"NON_NULL","description":"Indicates this type is a non-null. `ofType` is a valid field.","isDeprecated":false,"deprecationReason":null}],"possibleTypes":null},{"kind":"OBJECT","name":"__Field","description":"Object and Interface types are described by a list of Fields, each of which has a name, potentially a list of arguments, and a return type.","fields":[{"name":"name","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"description","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"args","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__InputValue","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"type","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Type","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"isDeprecated","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"deprecationReason","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"__InputValue","description":"Arguments provided to Fields or Directives and the input fields of an InputObject are represented as Input Values which describe their type and optionally a default value.","fields":[{"name":"name","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"description","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"type","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__Type","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"defaultValue","description":"A GraphQL-formatted string representing the default value for this input value.","args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"__EnumValue","description":"One possible value for a given Enum. Enum values are unique values, not a placeholder for a string or numeric value. However an Enum value is returned in a JSON response as a string.","fields":[{"name":"name","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"description","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"isDeprecated","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"deprecationReason","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"OBJECT","name":"__Directive","description":"A Directive provides a way to describe alternate runtime execution and type validation behavior in a GraphQL document.\n\nIn some cases, you need to provide options to alter GraphQL's execution behavior in ways field arguments will not suffice, such as conditionally including or skipping a field. Directives provide this by describing additional information to the executor.","fields":[{"name":"name","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"String","ofType":null}},"isDeprecated":false,"deprecationReason":null},{"name":"description","description":null,"args":[],"type":{"kind":"SCALAR","name":"String","ofType":null},"isDeprecated":false,"deprecationReason":null},{"name":"locations","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"ENUM","name":"__DirectiveLocation","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"args","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"LIST","name":null,"ofType":{"kind":"NON_NULL","name":null,"ofType":{"kind":"OBJECT","name":"__InputValue","ofType":null}}}},"isDeprecated":false,"deprecationReason":null},{"name":"onOperation","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":true,"deprecationReason":"Use `locations`."},{"name":"onFragment","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":true,"deprecationReason":"Use `locations`."},{"name":"onField","description":null,"args":[],"type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"isDeprecated":true,"deprecationReason":"Use `locations`."}],"inputFields":null,"interfaces":[],"enumValues":null,"possibleTypes":null},{"kind":"ENUM","name":"__DirectiveLocation","description":"A Directive can be adjacent to many parts of the GraphQL language, a __DirectiveLocation describes one such possible adjacencies.","fields":null,"inputFields":null,"interfaces":null,"enumValues":[{"name":"QUERY","description":"Location adjacent to a query operation.","isDeprecated":false,"deprecationReason":null},{"name":"MUTATION","description":"Location adjacent to a mutation operation.","isDeprecated":false,"deprecationReason":null},{"name":"SUBSCRIPTION","description":"Location adjacent to a subscription operation.","isDeprecated":false,"deprecationReason":null},{"name":"FIELD","description":"Location adjacent to a field.","isDeprecated":false,"deprecationReason":null},{"name":"FRAGMENT_DEFINITION","description":"Location adjacent to a fragment definition.","isDeprecated":false,"deprecationReason":null},{"name":"FRAGMENT_SPREAD","description":"Location adjacent to a fragment spread.","isDeprecated":false,"deprecationReason":null},{"name":"INLINE_FRAGMENT","description":"Location adjacent to an inline fragment.","isDeprecated":false,"deprecationReason":null},{"name":"SCHEMA","description":"Location adjacent to a schema definition.","isDeprecated":false,"deprecationReason":null},{"name":"SCALAR","description":"Location adjacent to a scalar definition.","isDeprecated":false,"deprecationReason":null},{"name":"OBJECT","description":"Location adjacent to an object type definition.","isDeprecated":false,"deprecationReason":null},{"name":"FIELD_DEFINITION","description":"Location adjacent to a field definition.","isDeprecated":false,"deprecationReason":null},{"name":"ARGUMENT_DEFINITION","description":"Location adjacent to an argument definition.","isDeprecated":false,"deprecationReason":null},{"name":"INTERFACE","description":"Location adjacent to an interface definition.","isDeprecated":false,"deprecationReason":null},{"name":"UNION","description":"Location adjacent to a union definition.","isDeprecated":false,"deprecationReason":null},{"name":"ENUM","description":"Location adjacent to an enum definition.","isDeprecated":false,"deprecationReason":null},{"name":"ENUM_VALUE","description":"Location adjacent to an enum value definition.","isDeprecated":false,"deprecationReason":null},{"name":"INPUT_OBJECT","description":"Location adjacent to an input object type definition.","isDeprecated":false,"deprecationReason":null},{"name":"INPUT_FIELD_DEFINITION","description":"Location adjacent to an input object field definition.","isDeprecated":false,"deprecationReason":null}],"possibleTypes":null}],"directives":[{"name":"skip","description":"Directs the executor to skip this field or fragment when the `if` argument is true.","locations":["FIELD","FRAGMENT_SPREAD","INLINE_FRAGMENT"],"args":[{"name":"if","description":"Skipped when true.","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"defaultValue":null}]},{"name":"include","description":"Directs the executor to include this field or fragment only when the `if` argument is true.","locations":["FIELD","FRAGMENT_SPREAD","INLINE_FRAGMENT"],"args":[{"name":"if","description":"Included when true.","type":{"kind":"NON_NULL","name":null,"ofType":{"kind":"SCALAR","name":"Boolean","ofType":null}},"defaultValue":null}]},{"name":"deprecated","description":"Marks an element of a GraphQL schema as no longer supported.","locations":["FIELD_DEFINITION","ENUM_VALUE"],"args":[{"name":"reason","description":"Explains why this element was deprecated, usually also including a suggestion for how to access supported similar data. Formatted in [Markdown](https://daringfireball.net/projects/markdown/).","type":{"kind":"SCALAR","name":"String","ofType":null},"defaultValue":"\"No longer supported\""}]}]}


================================================
FILE: packages/controller/tsconfig.json
================================================
{
  "compilerOptions": {
    "outDir": "dist",
    "module": "esnext",
    "target": "es5",
    "lib": ["es6", "dom", "esnext.asynciterable"],
    "sourceMap": true,
    "jsx": "react",
    "moduleResolution": "node",
    "rootDir": "src",
    "forceConsistentCasingInFileNames": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "suppressImplicitAnyIndexErrors": true,
    "noUnusedLocals": true,
    "types": ["jest", "node", "react", "react-dom", "react-router-dom"],
    "skipLibCheck": true,
    "declaration": true,
    "baseUrl": "..",
    "paths": {
      "@abb/*": ["./*/src"]
    }
  },
  "exclude": [
    "node_modules",
    "build",
    "scripts",
    "acceptance-tests",
    "webpack",
    "jest",
    "src/setupTests.ts"
  ]
}



================================================
FILE: packages/controller/tslint.json
================================================
{
  "extends": ["tslint-react", "../../tslint.json"],
  "linterOptions": {
    "exclude": ["config/**/*.js", "node_modules/**/*.ts"]
  }
}



================================================
FILE: packages/controller/src/index.ts
================================================
export * from "./modules/RegisterController";
export * from "./modules/LoginController";
export * from "./modules/ForgotPasswordController";
export * from "./modules/ChangePasswordController";
export * from "./modules/LogoutController";
export * from "./modules/auth/AuthRoute";
export * from "./types/NormalizedErrorMap";

// Athlete Controllers
export * from "./modules/CreateAthleteController";
export * from "./modules/SearchAthletesController";
export * from "./modules/ViewAthleteController";
export * from "./modules/GetRatingBreakdownController";



================================================
FILE: packages/controller/src/schemaTypes.ts
================================================


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ForgotPasswordChangeMutation
// ====================================================

export interface ForgotPasswordChangeMutation_forgotPasswordChange {
  path: string;
  message: string;
}

export interface ForgotPasswordChangeMutation {
  forgotPasswordChange: ForgotPasswordChangeMutation_forgotPasswordChange[] | null;
}

export interface ForgotPasswordChangeMutationVariables {
  newPassword: string;
  key: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: CreateMessageMutation
// ====================================================

export interface CreateMessageMutation {
  createMessage: boolean;
}

export interface CreateMessageMutationVariables {
  message: MessageInput;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: CreateListingMutation
// ====================================================

export interface CreateListingMutation {
  createListing: boolean;
}

export interface CreateListingMutationVariables {
  picture?: any | null;
  name: string;
  category: string;
  description: string;
  price: number;
  beds: number;
  guests: number;
  latitude: number;
  longitude: number;
  amenities: string[];
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: FindListingsQuery
// ====================================================

export interface FindListingsQuery_findListings_owner {
  id: string;
  email: string;
}

export interface FindListingsQuery_findListings {
  id: string;
  name: string;
  pictureUrl: string | null;
  owner: FindListingsQuery_findListings_owner;
}

export interface FindListingsQuery {
  findListings: FindListingsQuery_findListings[];
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: SendForgotPasswordEmailMutation
// ====================================================

export interface SendForgotPasswordEmailMutation {
  sendForgotPasswordEmail: boolean | null;
}

export interface SendForgotPasswordEmailMutationVariables {
  email: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: LoginMutation
// ====================================================

export interface LoginMutation_login_errors {
  path: string;
  message: string;
}

export interface LoginMutation_login {
  errors: LoginMutation_login_errors[] | null;
  sessionId: string | null;
}

export interface LoginMutation {
  login: LoginMutation_login;
}

export interface LoginMutationVariables {
  email: string;
  password: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: LogoutMutation
// ====================================================

export interface LogoutMutation {
  logout: boolean | null;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: RegisterMutation
// ====================================================

export interface RegisterMutation_register {
  path: string;
  message: string;
}

export interface RegisterMutation {
  register: RegisterMutation_register[] | null;
}

export interface RegisterMutationVariables {
  email: string;
  password: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: SearchListingsQuery
// ====================================================

export interface SearchListingsQuery_searchListings_owner {
  id: string;
  email: string;
}

export interface SearchListingsQuery_searchListings {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  beds: number;
  guests: number;
  longitude: number;
  latitude: number;
  amenities: string[];
  pictureUrl: string | null;
  owner: SearchListingsQuery_searchListings_owner;
}

export interface SearchListingsQuery {
  searchListings: SearchListingsQuery_searchListings[];
}

export interface SearchListingsQueryVariables {
  input?: SearchListingsInput | null;
  offset: number;
  limit: number;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateListingMutation
// ====================================================

export interface UpdateListingMutation {
  updateListing: boolean;
}

export interface UpdateListingMutationVariables {
  listingId: string;
  input: UpdateListingInput;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ViewListingQuery
// ====================================================

export interface ViewListingQuery_viewListing_owner {
  id: string;
  email: string;
}

export interface ViewListingQuery_viewListing {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  beds: number;
  guests: number;
  longitude: number;
  latitude: number;
  amenities: string[];
  pictureUrl: string | null;
  owner: ViewListingQuery_viewListing_owner;
}

export interface ViewListingQuery {
  viewListing: ViewListingQuery_viewListing | null;
}

export interface ViewListingQueryVariables {
  id: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ViewMessagesQuery
// ====================================================

export interface ViewMessagesQuery_messages_user {
  id: string;
  email: string;
}

export interface ViewMessagesQuery_messages {
  text: string;
  user: ViewMessagesQuery_messages_user;
  listingId: string;
}

export interface ViewMessagesQuery {
  messages: ViewMessagesQuery_messages[];
}

export interface ViewMessagesQueryVariables {
  listingId: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL subscription operation: NewMessageSubscription
// ====================================================

export interface NewMessageSubscription_newMessage_user {
  id: string;
  email: string;
}

export interface NewMessageSubscription_newMessage {
  text: string;
  user: NewMessageSubscription_newMessage_user;
  listingId: string;
}

export interface NewMessageSubscription {
  newMessage: NewMessageSubscription_newMessage;
}

export interface NewMessageSubscriptionVariables {
  listingId: string;
}


/* tslint:disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: MeQuery
// ====================================================

export interface MeQuery_me {
  email: string;
}

export interface MeQuery {
  me: MeQuery_me | null;
}

/* tslint:disable */
// This file was automatically generated and should not be edited.

//==============================================================
// START Enums and Input Objects
//==============================================================

// 
export interface MessageInput {
  text: string;
  listingId: string;
}

// 
export interface SearchListingsInput {
  guests?: number | null;
  beds?: number | null;
  name?: string | null;
}

// 
export interface UpdateListingInput {
  name?: string | null;
  picture?: any | null;
  pictureUrl?: string | null;
  category?: string | null;
  description?: string | null;
  price?: number | null;
  beds?: number | null;
  guests?: number | null;
  latitude?: number | null;
  longitude?: number | null;
  amenities?: string[] | null;
}

//==============================================================
// END Enums and Input Objects
//==============================================================


================================================
FILE: packages/controller/src/modules/auth/AuthRoute.tsx
================================================
import * as React from "react";
import { graphql, ChildProps } from "react-apollo";
import { RouteProps, Route, RouteComponentProps, Redirect } from "react-router";
import gql from "graphql-tag";
import { MeQuery } from "../../schemaTypes";

type Props = RouteProps;

class C extends React.PureComponent<ChildProps<Props, MeQuery>> {
  renderRoute = (routeProps: RouteComponentProps<{}>) => {
    const { data, component } = this.props;

    if (!data || data.loading) {
      // loading screen
      return null;
    }

    if (!data.me) {
      // user not logged in
      return (
        <Redirect
          to={{
            pathname: "/login",
            state: { next: routeProps.location.pathname }
          }}
        />
      );
    }

    const Component = component as any;

    return <Component {...routeProps} />;
  };

  render() {
    const { data: _, component: __, ...rest } = this.props;
    return <Route {...rest} render={this.renderRoute} />;
  }
}

const meQuery = gql`
  query MeQuery {
    me {
      email
    }
  }
`;

export const AuthRoute = graphql<Props, MeQuery>(meQuery)(C);



================================================
FILE: packages/controller/src/modules/ChangePasswordController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";
import { NormalizedErrorMap } from "../../types/NormalizedErrorMap";

interface Props {
  children: (data: {
    submit: (values: { newPassword: string; key: string }) => Promise<NormalizedErrorMap | null>;
  }) => JSX.Element | null;
}

export class ChangePasswordController extends React.PureComponent<Props> {
  submit = async (values: { newPassword: string; key: string }) => {
    try {
      await apiClient.post("/auth/reset-password", {
        newPassword: values.newPassword,
        token: values.key,
      });

      return null;
    } catch (error: any) {
      const apiError = handleApiError(error);

      // Normalize errors to match expected format
      const normalizedErrors: NormalizedErrorMap = {};

      if (apiError.errors && apiError.errors.length > 0) {
        apiError.errors.forEach((err: any) => {
          normalizedErrors[err.path] = err.message;
        });
      } else {
        normalizedErrors.newPassword = apiError.error;
      }

      return normalizedErrors;
    }
  };

  render() {
    return this.props.children({ submit: this.submit });
  }
}



================================================
FILE: packages/controller/src/modules/CreateAthleteController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";
import { NormalizedErrorMap } from "../../types/NormalizedErrorMap";

interface AthleteInput {
  firstName: string;
  lastName: string;
  primarySport: string;
  dateOfBirth?: Date;
  bio?: string;
  profilePictureUrl?: string;
  hometown?: string;
  highSchool?: string;
  college?: string;
  graduationYear?: number;
  positions?: string[];
  heightFeet?: string;
  weight?: number;
  phoneNumber?: string;
  socialMediaLinks?: string[];
  performanceScore?: number;
  physicalScore?: number;
  academicScore?: number;
  socialScore?: number;
  evaluationScore?: number;
  isPublic?: boolean;
}

interface Props {
  children: (data: {
    submit: (values: AthleteInput) => Promise<{ errors: NormalizedErrorMap | null; athlete?: any }>;
  }) => JSX.Element | null;
}

export class CreateAthleteController extends React.PureComponent<Props> {
  submit = async (values: AthleteInput) => {
    try {
      const response = await apiClient.post("/athletes", values);

      return {
        errors: null,
        athlete: response.data.athlete,
      };
    } catch (error: any) {
      const apiError = handleApiError(error);

      // Normalize errors to match expected format
      const normalizedErrors: NormalizedErrorMap = {};

      if (apiError.errors && apiError.errors.length > 0) {
        apiError.errors.forEach((err: any) => {
          normalizedErrors[err.path] = err.message;
        });
      } else {
        normalizedErrors.general = apiError.error;
      }

      return { errors: normalizedErrors };
    }
  };

  render() {
    return this.props.children({ submit: this.submit });
  }
}



================================================
FILE: packages/controller/src/modules/CreateListing/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { graphql } from "react-apollo";

import {
  CreateListingMutation,
  CreateListingMutationVariables
} from "../../schemaTypes";

export const createListingMutation = gql`
  mutation CreateListingMutation(
    $picture: Upload,
    $name: String!
    $category: String!
    $description: String!
    $price: Int!
    $beds: Int!
    $guests: Int!
    $latitude: Float!
    $longitude: Float!
    $amenities: [String!]!
  ) {
    createListing(
      input: {
        picture: $picture
        name: $name
        category: $category
        description: $description
        price: $price
        beds: $beds
        guests: $guests
        latitude: $latitude
        longitude: $longitude
        amenities: $amenities
      }
    )
  }
`;

export interface WithCreateListing {
  createListing: (variables: CreateListingMutationVariables) => void;
}

export const withCreateListing = graphql<
  any,
  CreateListingMutation,
  CreateListingMutationVariables,
  WithCreateListing
>(createListingMutation, {
  props: ({ mutate }) => ({
    createListing: async variables => {
      if (!mutate) {
        return;
      }

      const response = await mutate({
        variables
      });

      console.log(response);
    }
  })
});



================================================
FILE: packages/controller/src/modules/CreateMessage/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { Mutation, MutationFn } from "react-apollo";
import {
  CreateMessageMutation,
  CreateMessageMutationVariables
} from "../../schemaTypes";

export const createMessageMutation = gql`
  mutation CreateMessageMutation($message: MessageInput!) {
    createMessage(message: $message)
  }
`;

export interface WithCreateMessage {
  createMessage: MutationFn<
    CreateMessageMutation,
    CreateMessageMutationVariables
  >;
}

interface Props {
  children: (data: WithCreateMessage) => JSX.Element | null;
}

export class CreateMessage extends React.PureComponent<Props> {
  render() {
    const { children } = this.props;
    return (
      <Mutation<CreateMessageMutation, CreateMessageMutationVariables>
        mutation={createMessageMutation}
      >
        {mutate => {
          return children({
            createMessage: mutate
          });
        }}
      </Mutation>
    );
  }
}



================================================
FILE: packages/controller/src/modules/FindListings/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { graphql } from "react-apollo";
import {
  FindListingsQuery,
  FindListingsQuery_findListings
} from "../../schemaTypes";

export const findListingsQuery = gql`
  query FindListingsQuery {
    findListings {
      id
      name
      pictureUrl
      owner {
        id
        email
      }
    }
  }
`;

export interface WithFindListings {
  listings: FindListingsQuery_findListings[];
  loading: boolean;
}

export const withFindListings = graphql<
  any,
  FindListingsQuery,
  {},
  WithFindListings
>(findListingsQuery, {
  props: ({ data }) => {
    let listings: FindListingsQuery_findListings[] = [];

    if (data && !data.loading && data.findListings) {
      listings = data.findListings;
    }

    return {
      listings,
      loading: data ? data.loading : false
    };
  }
});



================================================
FILE: packages/controller/src/modules/ForgotPasswordController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";

interface Props {
  children: (data: {
    submit: (values: { email: string }) => Promise<null>;
  }) => JSX.Element | null;
}

export class ForgotPasswordController extends React.PureComponent<Props> {
  submit = async (values: { email: string }) => {
    try {
      await apiClient.post("/auth/forgot-password", {
        email: values.email,
      });

      return null;
    } catch (error: any) {
      // Don't reveal errors for security
      console.error("Forgot password error:", handleApiError(error));
      return null;
    }
  };

  render() {
    return this.props.children({ submit: this.submit });
  }
}



================================================
FILE: packages/controller/src/modules/GetRatingBreakdownController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";

interface Props {
  athleteId: string;
  children: (data: {
    loading: boolean;
    breakdown: any | null;
    error: string | null;
    refetch: () => Promise<void>;
  }) => JSX.Element | null;
}

interface State {
  loading: boolean;
  breakdown: any | null;
  error: string | null;
}

export class GetRatingBreakdownController extends React.Component<Props, State> {
  state: State = {
    loading: true,
    breakdown: null,
    error: null,
  };

  componentDidMount() {
    this.fetchBreakdown();
  }

  componentDidUpdate(prevProps: Props) {
    if (prevProps.athleteId !== this.props.athleteId) {
      this.fetchBreakdown();
    }
  }

  fetchBreakdown = async () => {
    this.setState({ loading: true, error: null });

    try {
      const response = await apiClient.get(`/ratings/${this.props.athleteId}/breakdown`);

      this.setState({
        loading: false,
        breakdown: response.data.breakdown,
        error: null,
      });
    } catch (error: any) {
      const apiError = handleApiError(error);
      this.setState({
        loading: false,
        error: apiError.error,
      });
    }
  };

  render() {
    return this.props.children({
      loading: this.state.loading,
      breakdown: this.state.breakdown,
      error: this.state.error,
      refetch: this.fetchBreakdown,
    });
  }
}



================================================
FILE: packages/controller/src/modules/LoginController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";
import { NormalizedErrorMap } from "../../types/NormalizedErrorMap";

interface Props {
  onSessionId?: (sessionId: string) => void;
  children: (data: {
    submit: (values: { email: string; password: string }) => Promise<NormalizedErrorMap | null>;
  }) => JSX.Element | null;
}

export class LoginController extends React.PureComponent<Props> {
  submit = async (values: { email: string; password: string }) => {
    try {
      const response = await apiClient.post("/auth/login", {
        email: values.email,
        password: values.password,
      });

      // Session is managed via cookies, no need to handle sessionId
      if (this.props.onSessionId) {
        // For backward compatibility, call with user ID if needed
        this.props.onSessionId(response.data.user.id);
      }

      return null;
    } catch (error: any) {
      const apiError = handleApiError(error);

      // Normalize errors to match expected format
      const normalizedErrors: NormalizedErrorMap = {};

      if (apiError.errors && apiError.errors.length > 0) {
        apiError.errors.forEach((err: any) => {
          normalizedErrors[err.path] = err.message;
        });
      } else {
        normalizedErrors.email = apiError.error;
      }

      return normalizedErrors;
    }
  };

  render() {
    return this.props.children({ submit: this.submit });
  }
}



================================================
FILE: packages/controller/src/modules/LogoutController/index.tsx
================================================
import * as React from "react";
import { apiClient } from "@abb/common";

interface Props {
  children: (data: {
    logout: () => Promise<void>;
  }) => JSX.Element | null;
}

export class LogoutController extends React.PureComponent<Props> {
  logout = async () => {
    try {
      await apiClient.post("/auth/logout");
      // Redirect to login page after logout
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    } catch (error) {
      console.error("Logout error:", error);
      // Still redirect even on error
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
  };

  render() {
    return this.props.children({ logout: this.logout });
  }
}



================================================
FILE: packages/controller/src/modules/RegisterController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";
import { NormalizedErrorMap } from "../../types/NormalizedErrorMap";

interface Props {
  children: (data: {
    submit: (values: { email: string; password: string; role?: string }) => Promise<NormalizedErrorMap | null>;
  }) => JSX.Element | null;
}

export class RegisterController extends React.PureComponent<Props> {
  submit = async (values: { email: string; password: string; role?: string }) => {
    try {
      await apiClient.post("/auth/register", {
        email: values.email,
        password: values.password,
        role: values.role || "athlete",
      });

      return null;
    } catch (error: any) {
      const apiError = handleApiError(error);

      // Normalize errors to match expected format
      const normalizedErrors: NormalizedErrorMap = {};

      if (apiError.errors && apiError.errors.length > 0) {
        apiError.errors.forEach((err: any) => {
          normalizedErrors[err.path] = err.message;
        });
      } else {
        normalizedErrors.email = apiError.error;
      }

      return normalizedErrors;
    }
  };

  render() {
    return this.props.children({ submit: this.submit });
  }
}



================================================
FILE: packages/controller/src/modules/SearchAthletesController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";

interface SearchFilters {
  sport?: string;
  minStars?: number;
  maxStars?: number;
  location?: string;
  graduationYear?: number;
  q?: string;
  limit?: number;
  offset?: number;
}

interface Props {
  filters?: SearchFilters;
  children: (data: {
    loading: boolean;
    athletes: any[];
    total: number;
    error: string | null;
    refetch: () => Promise<void>;
  }) => JSX.Element | null;
}

interface State {
  loading: boolean;
  athletes: any[];
  total: number;
  error: string | null;
}

export class SearchAthletesController extends React.Component<Props, State> {
  state: State = {
    loading: true,
    athletes: [],
    total: 0,
    error: null,
  };

  componentDidMount() {
    this.fetchAthletes();
  }

  componentDidUpdate(prevProps: Props) {
    // Refetch if filters change
    if (JSON.stringify(prevProps.filters) !== JSON.stringify(this.props.filters)) {
      this.fetchAthletes();
    }
  }

  fetchAthletes = async () => {
    this.setState({ loading: true, error: null });

    try {
      const params: any = {};

      if (this.props.filters) {
        const { sport, minStars, maxStars, location, graduationYear, q, limit, offset } = this.props.filters;

        if (sport) params.sport = sport;
        if (minStars !== undefined) params.minStars = minStars;
        if (maxStars !== undefined) params.maxStars = maxStars;
        if (location) params.location = location;
        if (graduationYear) params.graduationYear = graduationYear;
        if (q) params.q = q;
        if (limit) params.limit = limit;
        if (offset) params.offset = offset;
      }

      const endpoint = this.props.filters?.q ? "/athletes/search" : "/athletes";
      const response = await apiClient.get(endpoint, { params });

      this.setState({
        loading: false,
        athletes: response.data.athletes,
        total: response.data.total,
        error: null,
      });
    } catch (error: any) {
      const apiError = handleApiError(error);
      this.setState({
        loading: false,
        error: apiError.error,
      });
    }
  };

  render() {
    return this.props.children({
      loading: this.state.loading,
      athletes: this.state.athletes,
      total: this.state.total,
      error: this.state.error,
      refetch: this.fetchAthletes,
    });
  }
}



================================================
FILE: packages/controller/src/modules/SearchListings/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { Query } from "react-apollo";
import {
  SearchListingsQuery,
  SearchListingsQueryVariables,
  SearchListingsQuery_searchListings
} from "../../schemaTypes";

export const searchListingsQuery = gql`
  query SearchListingsQuery(
    $input: SearchListingsInput
    $offset: Int!
    $limit: Int!
  ) {
    searchListings(input: $input, offset: $offset, limit: $limit) {
      id
      name
      category
      description
      price
      beds
      guests
      longitude
      latitude
      amenities
      pictureUrl
      owner {
        id
        email
      }
    }
  }
`;

export interface WithSearchListings {
  listings: SearchListingsQuery_searchListings[];
  loading: boolean;
  loadMore: () => void;
  hasMoreListings: boolean;
}

interface Props {
  variables: SearchListingsQueryVariables;
  children: (data: WithSearchListings) => JSX.Element | null;
}

export class SearchListings extends React.PureComponent<Props> {
  render() {
    const { children, variables } = this.props;
    return (
      <Query<SearchListingsQuery, SearchListingsQueryVariables>
        query={searchListingsQuery}
        variables={variables}
      >
        {({ data, loading, fetchMore }) => {
          let listings: SearchListingsQuery_searchListings[] = [];

          if (data && data.searchListings) {
            listings = data.searchListings;
          }

          // limit 5
          // 2
          // 2 % 5 = 2
          // 5 % 5 = 0
          // 5, 10, 15, 20
          let hasMoreListings = listings.length % variables.limit === 0;
          // listings length: 5
          // offset: 0
          // offset: 5

          if (listings.length <= variables.offset) {
            hasMoreListings = false;
          }

          return children({
            hasMoreListings,
            listings,
            loading,
            loadMore: () => {
              fetchMore({
                variables: {
                  ...variables,
                  offset: listings.length
                },
                updateQuery: (prev, { fetchMoreResult }) => {
                  if (!fetchMoreResult) {
                    return prev;
                  }
                  return {
                    ...prev,
                    searchListings: [
                      ...prev.searchListings,
                      ...fetchMoreResult.searchListings
                    ]
                  };
                }
              });
            }
          });
        }}
      </Query>
    );
  }
}



================================================
FILE: packages/controller/src/modules/UpdateListing/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { Mutation, MutationFn } from "react-apollo";
import {
  UpdateListingMutation,
  UpdateListingMutationVariables
} from "../../schemaTypes";

export const updateListingMutation = gql`
  mutation UpdateListingMutation(
    $listingId: String!
    $input: UpdateListingInput!
  ) {
    updateListing(listingId: $listingId, input: $input)
  }
`;

export interface WithUpdateListing {
  updateListing: MutationFn<
    UpdateListingMutation,
    UpdateListingMutationVariables
  >;
}

interface Props {
  children: (data: WithUpdateListing) => JSX.Element | null;
}

export class UpdateListing extends React.PureComponent<Props> {
  render() {
    const { children } = this.props;
    return (
      <Mutation<UpdateListingMutation, UpdateListingMutationVariables>
        mutation={updateListingMutation}
      >
        {mutate => {
          return children({
            updateListing: mutate
          });
        }}
      </Mutation>
    );
  }
}



================================================
FILE: packages/controller/src/modules/ViewAthleteController/index.tsx
================================================
import * as React from "react";
import { apiClient, handleApiError } from "@abb/common";

interface Props {
  athleteId: string;
  children: (data: {
    loading: boolean;
    athlete: any | null;
    error: string | null;
    refetch: () => Promise<void>;
  }) => JSX.Element | null;
}

interface State {
  loading: boolean;
  athlete: any | null;
  error: string | null;
}

export class ViewAthleteController extends React.Component<Props, State> {
  state: State = {
    loading: true,
    athlete: null,
    error: null,
  };

  componentDidMount() {
    this.fetchAthlete();
  }

  componentDidUpdate(prevProps: Props) {
    if (prevProps.athleteId !== this.props.athleteId) {
      this.fetchAthlete();
    }
  }

  fetchAthlete = async () => {
    this.setState({ loading: true, error: null });

    try {
      const response = await apiClient.get(`/athletes/${this.props.athleteId}`);

      this.setState({
        loading: false,
        athlete: response.data.athlete,
        error: null,
      });
    } catch (error: any) {
      const apiError = handleApiError(error);
      this.setState({
        loading: false,
        error: apiError.error,
      });
    }
  };

  render() {
    return this.props.children({
      loading: this.state.loading,
      athlete: this.state.athlete,
      error: this.state.error,
      refetch: this.fetchAthlete,
    });
  }
}



================================================
FILE: packages/controller/src/modules/ViewListing/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { Query } from "react-apollo";
import {
  ViewListingQuery_viewListing,
  ViewListingQuery,
  ViewListingQueryVariables
} from "../../schemaTypes";

export const viewListingQuery = gql`
  query ViewListingQuery($id: String!) {
    viewListing(id: $id) {
      id
      name
      category
      description
      price
      beds
      guests
      longitude
      latitude
      amenities
      pictureUrl
      owner {
        id
        email
      }
    }
  }
`;

export interface WithViewListing {
  listing: ViewListingQuery_viewListing | null;
  loading: boolean;
}

interface Props {
  listingId: string;
  children: (data: WithViewListing) => JSX.Element | null;
}

export class ViewListing extends React.PureComponent<Props> {
  render() {
    const { children, listingId } = this.props;
    return (
      <Query<ViewListingQuery, ViewListingQueryVariables>
        query={viewListingQuery}
        variables={{ id: listingId }}
      >
        {({ data, loading }) => {
          let listing: ViewListingQuery_viewListing | null = null;

          if (data && data.viewListing) {
            listing = data.viewListing;
          }

          return children({
            listing,
            loading
          });
        }}
      </Query>
    );
  }
}



================================================
FILE: packages/controller/src/modules/ViewMessages/index.tsx
================================================
// @ts-ignore
import * as React from "react";
import gql from "graphql-tag";
import { Query } from "react-apollo";
import {
  ViewMessagesQuery_messages,
  ViewMessagesQueryVariables,
  ViewMessagesQuery
} from "../../schemaTypes";

export const viewMessagesQuery = gql`
  query ViewMessagesQuery($listingId: String!) {
    messages(listingId: $listingId) {
      text
      user {
        id
        email
      }
      listingId
    }
  }
`;

export const newMessageSubscription = gql`
  subscription NewMessageSubscription($listingId: String!) {
    newMessage(listingId: $listingId) {
      text
      user {
        id
        email
      }
      listingId
    }
  }
`;

export interface WithViewMessages {
  messages: ViewMessagesQuery_messages[];
  loading: boolean;
  subscribe: () => () => void;
}

interface Props {
  listingId: string;
  children: (data: WithViewMessages) => JSX.Element | null;
}

export class ViewMessages extends React.PureComponent<Props> {
  render() {
    const { children, listingId } = this.props;
    return (
      <Query<ViewMessagesQuery, ViewMessagesQueryVariables>
        query={viewMessagesQuery}
        variables={{ listingId }}
      >
        {({ data, loading, subscribeToMore }) => {
          let messages: ViewMessagesQuery_messages[] = [];

          if (data && data.messages) {
            messages = data.messages;
          }

          return children({
            messages,
            loading,
            subscribe: () =>
              subscribeToMore({
                document: newMessageSubscription,
                variables: { listingId },
                updateQuery: (prev, { subscriptionData }) => {
                  console.log("prev", prev);
                  console.log("subscriptionData", subscriptionData);

                  if (!subscriptionData.data) {
                    return prev;
                  }

                  // update prev with new data
                  return {
                    ...prev,
                    messages: [
                      ...prev.messages,
                      (subscriptionData.data as any).newMessage
                    ]
                  };
                }
              })
          });
        }}
      </Query>
    );
  }
}



================================================
FILE: packages/controller/src/types/NormalizedErrorMap.ts
================================================
export interface NormalizedErrorMap {
  [key: string]: string;
}



================================================
FILE: packages/controller/src/utils/normalizeErrors.ts
================================================
interface Error {
  path: string;
  message: string;
}

export const normalizeErrors = (errors: Error[]) => {
  const errMap: { [key: string]: string } = {};

  errors.forEach(err => {
    errMap[err.path] = err.message;
  });

  return errMap;
};



================================================
FILE: packages/server/README.md
================================================
# graphql-ts-server-boilerplate

* Register - Send confirmation email
* Login
* Forgot Password
* Logout  
* Cookies and Http Header
* Authentication middleware
* Rate limiting
* Locking accounts
* Testing (probably Jest)

## Watch how it was made

Playlist: https://www.youtube.com/playlist?list=PLN3n1USn4xlky9uj6wOhfsPez7KZOqm2V



================================================
FILE: packages/server/ormconfig.json
================================================
[
  {
    "name": "production",
    "type": "postgres",
    "synchronize": false,
    "logging": false
  },
  {
    "name": "development",
    "type": "postgres",
    "host": "localhost",
    "port": 5432,
    "username": "postgres",
    "password": "postgres",
    "database": "graphql-ts-server-boilerplate",
    "synchronize": false,
    "logging": true,
    "entities": ["src/entity/**/*.ts"],
    "migrations": ["src/migration/**/*.ts"],
    "subscribers": ["src/subscriber/**/*.ts"],
    "cli": {
      "entitiesDir": "src/entity",
      "migrationsDir": "src/migration",
      "subscribersDir": "src/subscriber"
    }
  },
  {
    "name": "test",
    "type": "postgres",
    "host": "localhost",
    "port": 5432,
    "username": "postgres",
    "password": "postgres",
    "database": "graphql-ts-server-boilerplate-test",
    "synchronize": true,
    "logging": false,
    "dropSchema": true,
    "entities": ["src/entity/**/*.ts"],
    "migrations": ["src/migration/**/*.ts"],
    "subscribers": ["src/subscriber/**/*.ts"],
    "cli": {
      "entitiesDir": "src/entity",
      "migrationsDir": "src/migration",
      "subscribersDir": "src/subscriber"
    }
  }
]



================================================
FILE: packages/server/package.json
================================================
{
  "name": "@abb/server",
  "version": "0.0.1",
  "description": "Awesome project developed with TypeORM.",
  "devDependencies": {
    "@types/bcryptjs": "^2.4.1",
    "@types/connect-redis": "^0.0.7",
    "@types/express-rate-limit": "^2.9.3",
    "@types/express-session": "^1.15.8",
    "@types/faker": "^4.1.2",
    "@types/ioredis": "^3.2.7",
    "@types/jest": "^22.2.3",
    "@types/node": "^9.6.6",
    "@types/node-fetch": "^1.6.9",
    "@types/nodemailer": "^4.6.2",
    "@types/request-promise": "^4.1.41",
    "@types/shortid": "^0.0.29",
    "@types/sparkpost": "^2.1.3",
    "@types/supertest": "^2.0.12",
    "@types/uuid": "^3.4.3",
    "@types/yup": "^0.24.3",
    "cross-env": "^5.2.0",
    "jest": "^22.4.3",
    "nodemon": "^1.17.3",
    "rimraf": "^2.6.2",
    "supertest": "^6.3.3",
    "ts-jest": "^22.4.4",
    "ts-node": "6.0.0",
    "tslint": "^5.9.1",
    "tslint-config-prettier": "^1.12.0",
    "typescript": "^3.0.3"
  },
  "dependencies": {
    "@abb/common": "1.0.0",
    "@types/cors": "^2.8.12",
    "@types/express": "^4.11.1",
    "axios": "^0.18.0",
    "bcryptjs": "^2.4.3",
    "connect-redis": "^3.3.3",
    "cors": "^2.8.5",
    "dotenv": "^5.0.1",
    "dotenv-safe": "^6.0.0",
    "express": "^4.16.3",
    "express-rate-limit": "^2.11.0",
    "express-session": "^1.15.6",
    "faker": "^4.1.0",
    "ioredis": "^3.2.2",
    "node-fetch": "^2.1.2",
    "nodemailer": "^4.6.7",
    "pg": "^7.4.1",
    "rate-limit-redis": "^1.4.0",
    "reflect-metadata": "^0.1.12",
    "request-promise": "^4.2.2",
    "shortid": "^2.2.12",
    "sparkpost": "^2.1.2",
    "typeorm": "0.2.0",
    "uuid": "^3.2.1",
    "yup": "^0.24.1"
  },
  "scripts": {
    "start": "cross-env NODE_ENV=development nodemon --exec ts-node src/index.ts",
    "test": "cross-env NODE_ENV=test jest --watch",
    "test:coverage": "cross-env NODE_ENV=test jest --coverage",
    "build": "rimraf ./dist && tsc"
  },
  "jest": {
    "rootDir": "./src",
    "globalSetup": "./testUtils/callSetup.js",
    "transform": {
      "^.+\\.tsx?$": "ts-jest"
    },
    "testRegex": "(/__tests__/.*|(\\.|/)(test|spec))\\.(jsx?|tsx?)$",
    "moduleFileExtensions": [
      "ts",
      "tsx",
      "js",
      "jsx",
      "json",
      "node"
    ]
  }
}



================================================
FILE: packages/server/tsconfig.json
================================================
{
  "compilerOptions": {
    "target": "es6",
    "module": "commonjs",
    "lib": ["dom", "es6", "es2017", "esnext.asynciterable"],
    "sourceMap": true,
    "outDir": "./dist",
    "moduleResolution": "node",

    "removeComments": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noImplicitThis": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "allowSyntheticDefaultImports": false,
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "baseUrl": "..",
    "paths": {
      "@abb/*": ["./*/src"]
    }
  },
  "exclude": ["node_modules"],
  "include": ["./src/**/*.tsx", "./src/**/*.ts"]
}



================================================
FILE: packages/server/tslint.json
================================================
{
  "extends": ["../../tslint.json"]
}



================================================
FILE: packages/server/.env.example
================================================
FRONTEND_HOST=


================================================
FILE: packages/server/src/constants.ts
================================================
export const redisSessionPrefix = "sess:";
export const userSessionIdPrefix = "userSids:";
export const forgotPasswordPrefix = "forgotPassword:";
export const listingCacheKey = "listingCache";



================================================
FILE: packages/server/src/index.ts
================================================
import { startServer } from "./startServer";

startServer();



================================================
FILE: packages/server/src/middleware.ts
================================================
const isAuthenticated = async (
  resolve: any,
  parent: any,
  args: any,
  context: any,
  info: any
) => {
  if (!context.session.userId) {
    // user is not logged in
    throw new Error("not authenticated from graphql middleware");
  }

  return resolve(parent, args, context, info);
};

export const middleware = {
  Mutation: {
    createListing: isAuthenticated,
    deleteListing: isAuthenticated
  }
};



================================================
FILE: packages/server/src/redis.ts
================================================
import * as Redis from "ioredis";

export const redis =
  process.env.NODE_ENV === "production"
    ? new Redis(process.env.REDIS_URL)
    : new Redis();



================================================
FILE: packages/server/src/shield.ts
================================================
import { rule, shield } from "graphql-shield";

const isAuthenticated = rule()((_: any, __: any, context: any) => {
  return !!context.session.userId;
});

export const middlewareShield = shield({
  Mutation: {
    createListing: isAuthenticated,
    deleteListing: isAuthenticated
  }
});



================================================
FILE: packages/server/src/startServer.ts
================================================
import "reflect-metadata";
// tslint:disable-next-line:no-var-requires
require("dotenv-safe").config();
import * as express from "express";
import { Express } from "express";
import * as session from "express-session";
import * as connectRedis from "connect-redis";
import * as RateLimit from "express-rate-limit";
import * as RateLimitRedisStore from "rate-limit-redis";
import * as cors from "cors";

import { redis } from "./redis";
import { createTypeormConn } from "./utils/createTypeormConn";
import { confirmEmail } from "./routes/confirmEmail";
import { redisSessionPrefix } from "./constants";
import { createTestConn } from "./testUtils/createTestConn";
import { errorHandler } from "./middleware/errorHandler.middleware";
import { apiRouter } from "./routes/api/v1";

const SESSION_SECRET = process.env.SESSION_SECRET;
if (!SESSION_SECRET && process.env.NODE_ENV !== "test") {
  throw new Error("SESSION_SECRET environment variable is required");
}
const RedisStore = connectRedis(session as any);

export const startServer = async (): Promise<Express> => {
  if (process.env.NODE_ENV === "test") {
    await redis.flushall();
  }

  const app = express();

  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Rate limiting
  app.use(
    new RateLimit({
      store: new RateLimitRedisStore({
        client: redis,
      }),
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 100, // limit each IP to 100 requests per windowMs
      delayMs: 0, // disable delaying - full speed until the max limit is reached
    })
  );

  // Session management
  app.use(
    session({
      store: new RedisStore({
        client: redis as any,
        prefix: redisSessionPrefix,
      }),
      name: "qid",
      secret: SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      },
    } as any)
  );

  // CORS
  app.use(
    cors({
      credentials: true,
      origin:
        process.env.NODE_ENV === "test"
          ? "*"
          : (process.env.FRONTEND_HOST as string) || "http://localhost:3000",
    })
  );

  // Static files
  app.use("/images", express.static("images"));

  // Email confirmation route
  app.get("/confirm/:id", confirmEmail);

  // Mount REST API routes
  app.use("/api/v1", apiRouter);

  // Global error handler (must be last)
  app.use(errorHandler);

  // Database connection
  if (process.env.NODE_ENV === "test") {
    await createTestConn(true);
  } else {
    await createTypeormConn();
  }

  const port = process.env.NODE_ENV === "test" ? 0 : process.env.PORT || 4000;

  const server = app.listen(port, () => {
    if (process.env.NODE_ENV !== "test") {
      console.log(`Server is running on localhost:${port}`);
    }
  });

  // For testing: attach the server instance
  (app as any).server = server;

  return app;
};



================================================
FILE: packages/server/src/__tests__/integration/athletes.test.ts
================================================
import * as request from "supertest";
import { Connection } from "typeorm";
import { startServer } from "../../startServer";
import { createTestConn } from "../../testUtils/createTestConn";
import { User } from "../../entity/User";
import { Athlete } from "../../entity/Athlete";
import { Express } from "express";

let app: Express;
let conn: Connection;
let authCookie: string[];
let userId: string;

beforeAll(async () => {
  conn = await createTestConn();
  app = await startServer();

  // Create and login a test user
  const user = User.create({
    email: "athlete@example.com",
    password: "password123",
    confirmed: true,
    role: "athlete",
  });
  await user.save();
  userId = user.id;

  const loginResponse = await request(app).post("/api/v1/auth/login").send({
    email: "athlete@example.com",
    password: "password123",
  });

  authCookie = loginResponse.headers["set-cookie"];
});

afterAll(async () => {
  await conn.close();
  const server = (app as any).server;
  if (server) {
    server.close();
  }
});

describe("Athletes API", () => {
  describe("POST /api/v1/athletes", () => {
    it("creates an athlete profile successfully", async () => {
      const response = await request(app)
        .post("/api/v1/athletes")
        .set("Cookie", authCookie)
        .send({
          firstName: "John",
          lastName: "Doe",
          primarySport: "Football",
          positions: ["Quarterback", "Safety"],
          heightFeet: "6'2\"",
          weight: 195,
          graduationYear: 2025,
          hometown: "Dallas, TX",
          performanceScore: 85,
          physicalScore: 80,
          academicScore: 75,
          socialScore: 70,
          evaluationScore: 80,
        });

      expect(response.status).toBe(201);
      expect(response.body.athlete).toHaveProperty("id");
      expect(response.body.athlete.firstName).toBe("John");
      expect(response.body.athlete.lastName).toBe("Doe");
      expect(response.body.athlete.primarySport).toBe("Football");
      expect(response.body.athlete.starRating).toBeGreaterThan(0);

      // Verify star rating calculation
      // Expected composite: (85*0.4) + (80*0.2) + (75*0.15) + (70*0.15) + (80*0.1)
      // = 34 + 16 + 11.25 + 10.5 + 8 = 79.75
      // Star rating should be 4.0 (70-79 range)
      expect(response.body.athlete.starRating).toBe(4.0);
    });

    it("returns 401 when not authenticated", async () => {
      const response = await request(app).post("/api/v1/athletes").send({
        firstName: "Test",
        lastName: "User",
        primarySport: "Basketball",
      });

      expect(response.status).toBe(401);
    });

    it("returns 400 when trying to create duplicate profile", async () => {
      // First creation already happened in previous test
      const response = await request(app)
        .post("/api/v1/athletes")
        .set("Cookie", authCookie)
        .send({
          firstName: "Jane",
          lastName: "Smith",
          primarySport: "Soccer",
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain("already has");
    });
  });

  describe("GET /api/v1/athletes", () => {
    beforeAll(async () => {
      // Create some public athlete profiles for testing
      const user2 = User.create({
        email: "athlete2@example.com",
        password: "password123",
        confirmed: true,
        role: "athlete",
      });
      await user2.save();

      const athlete2 = Athlete.create({
        userId: user2.id,
        firstName: "Jane",
        lastName: "Smith",
        primarySport: "Basketball",
        performanceScore: 90,
        physicalScore: 85,
        academicScore: 88,
        socialScore: 80,
        evaluationScore: 87,
        starRating: 4.5,
        isPublic: true,
      });
      await athlete2.save();
    });

    it("returns list of public athletes", async () => {
      const response = await request(app).get("/api/v1/athletes");

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("athletes");
      expect(response.body).toHaveProperty("total");
      expect(Array.isArray(response.body.athletes)).toBe(true);
      expect(response.body.athletes.length).toBeGreaterThan(0);
    });

    it("filters by sport", async () => {
      const response = await request(app).get(
        "/api/v1/athletes?sport=Basketball"
      );

      expect(response.status).toBe(200);
      expect(response.body.athletes.length).toBeGreaterThan(0);
      response.body.athletes.forEach((athlete: any) => {
        expect(athlete.primarySport).toContain("Basketball");
      });
    });

    it("filters by star rating range", async () => {
      const response = await request(app).get(
        "/api/v1/athletes?minStars=4&maxStars=5"
      );

      expect(response.status).toBe(200);
      response.body.athletes.forEach((athlete: any) => {
        expect(athlete.starRating).toBeGreaterThanOrEqual(4);
        expect(athlete.starRating).toBeLessThanOrEqual(5);
      });
    });

    it("supports pagination", async () => {
      const response = await request(app).get(
        "/api/v1/athletes?limit=1&offset=0"
      );

      expect(response.status).toBe(200);
      expect(response.body.athletes.length).toBeLessThanOrEqual(1);
      expect(response.body.limit).toBe(1);
      expect(response.body.offset).toBe(0);
    });
  });

  describe("GET /api/v1/athletes/:id", () => {
    let athleteId: string;

    beforeAll(async () => {
      const athlete = await Athlete.findOne({ where: { userId } });
      athleteId = athlete!.id;
    });

    it("returns athlete by ID", async () => {
      const response = await request(app).get(
        `/api/v1/athletes/${athleteId}`
      );

      expect(response.status).toBe(200);
      expect(response.body.athlete).toHaveProperty("id");
      expect(response.body.athlete.id).toBe(athleteId);
    });

    it("returns 404 for non-existent athlete", async () => {
      const response = await request(app).get(
        "/api/v1/athletes/00000000-0000-0000-0000-000000000000"
      );

      expect(response.status).toBe(404);
      expect(response.body.error).toContain("not found");
    });
  });

  describe("GET /api/v1/athletes/me/profile", () => {
    it("returns current user's athlete profile", async () => {
      const response = await request(app)
        .get("/api/v1/athletes/me/profile")
        .set("Cookie", authCookie);

      expect(response.status).toBe(200);
      expect(response.body.athlete).toHaveProperty("id");
      expect(response.body.athlete.userId).toBe(userId);
    });

    it("returns 401 when not authenticated", async () => {
      const response = await request(app).get("/api/v1/athletes/me/profile");

      expect(response.status).toBe(401);
    });
  });

  describe("PUT /api/v1/athletes/:id", () => {
    let athleteId: string;

    beforeAll(async () => {
      const athlete = await Athlete.findOne({ where: { userId } });
      athleteId = athlete!.id;
    });

    it("updates athlete profile successfully", async () => {
      const response = await request(app)
        .put(`/api/v1/athletes/${athleteId}`)
        .set("Cookie", authCookie)
        .send({
          bio: "Updated bio for athlete profile",
          hometown: "Austin, TX",
          performanceScore: 90,
        });

      expect(response.status).toBe(200);
      expect(response.body.athlete.bio).toBe("Updated bio for athlete profile");
      expect(response.body.athlete.hometown).toBe("Austin, TX");
      expect(response.body.athlete.performanceScore).toBe(90);
      // Star rating should be recalculated
      expect(response.body.athlete.starRating).toBeGreaterThan(0);
    });

    it("returns 403 when trying to update another user's profile", async () => {
      // Create another user and athlete
      const user2 = User.create({
        email: "athlete3@example.com",
        password: "password123",
        confirmed: true,
        role: "athlete",
      });
      await user2.save();

      const athlete2 = Athlete.create({
        userId: user2.id,
        firstName: "Bob",
        lastName: "Johnson",
        primarySport: "Soccer",
        isPublic: true,
      });
      await athlete2.save();

      const response = await request(app)
        .put(`/api/v1/athletes/${athlete2.id}`)
        .set("Cookie", authCookie)
        .send({
          bio: "Trying to update someone else's profile",
        });

      expect(response.status).toBe(403);
      expect(response.body.error).toContain("permissions");
    });
  });

  describe("GET /api/v1/athletes/search", () => {
    it("searches athletes by name", async () => {
      const response = await request(app).get(
        "/api/v1/athletes/search?q=John"
      );

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("athletes");
      expect(response.body).toHaveProperty("total");
    });

    it("searches athletes by sport and star rating", async () => {
      const response = await request(app).get(
        "/api/v1/athletes/search?sport=Football&minStars=3&maxStars=5"
      );

      expect(response.status).toBe(200);
      expect(response.body.athletes).toBeDefined();
    });
  });
});



================================================
FILE: packages/server/src/__tests__/integration/auth.test.ts
================================================
import * as request from "supertest";
import { Connection } from "typeorm";
import { startServer } from "../../startServer";
import { createTestConn } from "../../testUtils/createTestConn";
import { User } from "../../entity/User";
import { Express } from "express";

let app: Express;
let conn: Connection;

beforeAll(async () => {
  conn = await createTestConn();
  app = await startServer();
});

afterAll(async () => {
  await conn.close();
  const server = (app as any).server;
  if (server) {
    server.close();
  }
});

describe("Auth API", () => {
  describe("POST /api/v1/auth/register", () => {
    it("registers a new user successfully", async () => {
      const response = await request(app)
        .post("/api/v1/auth/register")
        .send({
          email: "test@example.com",
          password: "password123",
          role: "athlete",
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("message");
      expect(response.body).toHaveProperty("userId");

      // Verify user was created in database
      const user = await User.findOne({
        where: { email: "test@example.com" },
      });
      expect(user).toBeTruthy();
      expect(user!.email).toBe("test@example.com");
      expect(user!.role).toBe("athlete");
    });

    it("returns error for duplicate email", async () => {
      // First registration
      await request(app).post("/api/v1/auth/register").send({
        email: "duplicate@example.com",
        password: "password123",
      });

      // Second registration with same email
      const response = await request(app)
        .post("/api/v1/auth/register")
        .send({
          email: "duplicate@example.com",
          password: "password456",
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toBeDefined();
      expect(response.body.errors[0].message).toContain("already taken");
    });

    it("validates email format", async () => {
      const response = await request(app)
        .post("/api/v1/auth/register")
        .send({
          email: "invalid-email",
          password: "password123",
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toBeDefined();
    });

    it("validates password length", async () => {
      const response = await request(app)
        .post("/api/v1/auth/register")
        .send({
          email: "test2@example.com",
          password: "12",
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toBeDefined();
    });
  });

  describe("POST /api/v1/auth/login", () => {
    beforeEach(async () => {
      // Create a confirmed user for login tests
      const user = User.create({
        email: "logintest@example.com",
        password: "password123",
        confirmed: true,
        role: "athlete",
      });
      await user.save();
    });

    it("logs in successfully with valid credentials", async () => {
      const response = await request(app).post("/api/v1/auth/login").send({
        email: "logintest@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Login successful");
      expect(response.body.user).toHaveProperty("id");
      expect(response.body.user).toHaveProperty("email");
      expect(response.body.user).toHaveProperty("role");
      expect(response.headers["set-cookie"]).toBeDefined();
    });

    it("returns error for invalid email", async () => {
      const response = await request(app).post("/api/v1/auth/login").send({
        email: "nonexistent@example.com",
        password: "password123",
      });

      expect(response.status).toBe(400);
      expect(response.body.errors[0].message).toContain("Invalid");
    });

    it("returns error for invalid password", async () => {
      const response = await request(app).post("/api/v1/auth/login").send({
        email: "logintest@example.com",
        password: "wrongpassword",
      });

      expect(response.status).toBe(400);
      expect(response.body.errors[0].message).toContain("Invalid");
    });

    it("returns error for unconfirmed email", async () => {
      // Create unconfirmed user
      const user = User.create({
        email: "unconfirmed@example.com",
        password: "password123",
        confirmed: false,
      });
      await user.save();

      const response = await request(app).post("/api/v1/auth/login").send({
        email: "unconfirmed@example.com",
        password: "password123",
      });

      expect(response.status).toBe(400);
      expect(response.body.errors[0].message).toContain("confirm");
    });
  });

  describe("GET /api/v1/auth/me", () => {
    it("returns current user when authenticated", async () => {
      // Create and login user
      const user = User.create({
        email: "metest@example.com",
        password: "password123",
        confirmed: true,
        role: "coach",
      });
      await user.save();

      const loginResponse = await request(app)
        .post("/api/v1/auth/login")
        .send({
          email: "metest@example.com",
          password: "password123",
        });

      const cookie = loginResponse.headers["set-cookie"];

      const response = await request(app)
        .get("/api/v1/auth/me")
        .set("Cookie", cookie);

      expect(response.status).toBe(200);
      expect(response.body.user).toHaveProperty("id");
      expect(response.body.user.email).toBe("metest@example.com");
      expect(response.body.user.role).toBe("coach");
    });

    it("returns 401 when not authenticated", async () => {
      const response = await request(app).get("/api/v1/auth/me");

      expect(response.status).toBe(401);
      expect(response.body.error).toContain("authenticated");
    });
  });

  describe("POST /api/v1/auth/logout", () => {
    it("logs out successfully", async () => {
      // Create and login user
      const user = User.create({
        email: "logouttest@example.com",
        password: "password123",
        confirmed: true,
      });
      await user.save();

      const loginResponse = await request(app)
        .post("/api/v1/auth/login")
        .send({
          email: "logouttest@example.com",
          password: "password123",
        });

      const cookie = loginResponse.headers["set-cookie"];

      const response = await request(app)
        .post("/api/v1/auth/logout")
        .set("Cookie", cookie);

      expect(response.status).toBe(200);
      expect(response.body.message).toContain("Logout successful");
    });
  });
});



================================================
FILE: packages/server/src/__tests__/unit/services/rating.service.test.ts
================================================
import { RatingService } from "../../../services/rating.service";

describe("RatingService", () => {
  let ratingService: RatingService;

  beforeEach(() => {
    ratingService = new RatingService();
  });

  describe("calculateCompositeScore", () => {
    it("calculates weighted average correctly with equal weights approach", () => {
      const score = ratingService.calculateCompositeScore({
        performanceScore: 80,
        physicalScore: 90,
        academicScore: 70,
        socialScore: 85,
        evaluationScore: 75,
      });

      // Expected: (80*0.4) + (90*0.2) + (70*0.15) + (85*0.15) + (75*0.1)
      // = 32 + 18 + 10.5 + 12.75 + 7.5 = 80.75
      expect(score).toBe(80.75);
    });

    it("calculates correctly with all scores at 100", () => {
      const score = ratingService.calculateCompositeScore({
        performanceScore: 100,
        physicalScore: 100,
        academicScore: 100,
        socialScore: 100,
        evaluationScore: 100,
      });

      expect(score).toBe(100);
    });

    it("calculates correctly with all scores at 0", () => {
      const score = ratingService.calculateCompositeScore({
        performanceScore: 0,
        physicalScore: 0,
        academicScore: 0,
        socialScore: 0,
        evaluationScore: 0,
      });

      expect(score).toBe(0);
    });

    it("clamps scores above 100 to 100", () => {
      const score = ratingService.calculateCompositeScore({
        performanceScore: 150,
        physicalScore: 200,
        academicScore: 120,
        socialScore: 110,
        evaluationScore: 180,
      });

      expect(score).toBe(100);
    });

    it("clamps negative scores to 0", () => {
      const score = ratingService.calculateCompositeScore({
        performanceScore: -10,
        physicalScore: -20,
        academicScore: -5,
        socialScore: -15,
        evaluationScore: -8,
      });

      expect(score).toBe(0);
    });

    it("handles mixed valid and invalid scores", () => {
      const score = ratingService.calculateCompositeScore({
        performanceScore: 150, // clamped to 100
        physicalScore: 50, // valid
        academicScore: -10, // clamped to 0
        socialScore: 75, // valid
        evaluationScore: 60, // valid
      });

      // Expected: (100*0.4) + (50*0.2) + (0*0.15) + (75*0.15) + (60*0.1)
      // = 40 + 10 + 0 + 11.25 + 6 = 67.25
      expect(score).toBe(67.25);
    });
  });

  describe("calculateStarRating", () => {
    it("returns 5 stars for 90+ score", () => {
      expect(ratingService.calculateStarRating(90)).toBe(5.0);
      expect(ratingService.calculateStarRating(95)).toBe(5.0);
      expect(ratingService.calculateStarRating(100)).toBe(5.0);
    });

    it("returns 4.5 stars for 80-89 score", () => {
      expect(ratingService.calculateStarRating(80)).toBe(4.5);
      expect(ratingService.calculateStarRating(85)).toBe(4.5);
      expect(ratingService.calculateStarRating(89)).toBe(4.5);
    });

    it("returns 4 stars for 70-79 score", () => {
      expect(ratingService.calculateStarRating(70)).toBe(4.0);
      expect(ratingService.calculateStarRating(75)).toBe(4.0);
      expect(ratingService.calculateStarRating(79)).toBe(4.0);
    });

    it("returns 3.5 stars for 60-69 score", () => {
      expect(ratingService.calculateStarRating(60)).toBe(3.5);
      expect(ratingService.calculateStarRating(65)).toBe(3.5);
      expect(ratingService.calculateStarRating(69)).toBe(3.5);
    });

    it("returns 3 stars for 50-59 score", () => {
      expect(ratingService.calculateStarRating(50)).toBe(3.0);
      expect(ratingService.calculateStarRating(55)).toBe(3.0);
      expect(ratingService.calculateStarRating(59)).toBe(3.0);
    });

    it("returns 2.5 stars for 40-49 score", () => {
      expect(ratingService.calculateStarRating(40)).toBe(2.5);
      expect(ratingService.calculateStarRating(45)).toBe(2.5);
      expect(ratingService.calculateStarRating(49)).toBe(2.5);
    });

    it("returns 2 stars for 30-39 score", () => {
      expect(ratingService.calculateStarRating(30)).toBe(2.0);
      expect(ratingService.calculateStarRating(35)).toBe(2.0);
      expect(ratingService.calculateStarRating(39)).toBe(2.0);
    });

    it("returns 1.5 stars for 20-29 score", () => {
      expect(ratingService.calculateStarRating(20)).toBe(1.5);
      expect(ratingService.calculateStarRating(25)).toBe(1.5);
      expect(ratingService.calculateStarRating(29)).toBe(1.5);
    });

    it("returns 1 star for 0-19 score", () => {
      expect(ratingService.calculateStarRating(0)).toBe(1.0);
      expect(ratingService.calculateStarRating(10)).toBe(1.0);
      expect(ratingService.calculateStarRating(15)).toBe(1.0);
      expect(ratingService.calculateStarRating(19)).toBe(1.0);
    });
  });

  describe("getTierLabel", () => {
    it("returns correct labels for all star ratings", () => {
      expect(ratingService.getTierLabel(5.0)).toBe("Elite NIL Prospect");
      expect(ratingService.getTierLabel(4.5)).toBe("Power 5 Ready");
      expect(ratingService.getTierLabel(4.0)).toBe("D1 Potential");
      expect(ratingService.getTierLabel(3.5)).toBe("High D1/Mid-Major");
      expect(ratingService.getTierLabel(3.0)).toBe("Solid College Athlete");
      expect(ratingService.getTierLabel(2.5)).toBe("D2/D3 Prospect");
      expect(ratingService.getTierLabel(2.0)).toBe("Developmental");
      expect(ratingService.getTierLabel(1.5)).toBe("Emerging Talent");
      expect(ratingService.getTierLabel(1.0)).toBe("Early Stage");
    });
  });

  describe("getRatingBreakdown", () => {
    it("returns complete breakdown with all components", () => {
      const breakdown = ratingService.getRatingBreakdown({
        performanceScore: 85,
        physicalScore: 90,
        academicScore: 75,
        socialScore: 80,
        evaluationScore: 70,
      });

      expect(breakdown).toHaveProperty("compositeScore");
      expect(breakdown).toHaveProperty("starRating");
      expect(breakdown).toHaveProperty("components");
      expect(breakdown).toHaveProperty("tier");

      // Check components
      expect(breakdown.components.performance.score).toBe(85);
      expect(breakdown.components.performance.weight).toBe(40);
      expect(breakdown.components.performance.contribution).toBe(34); // 85 * 0.4

      expect(breakdown.components.physical.score).toBe(90);
      expect(breakdown.components.physical.weight).toBe(20);
      expect(breakdown.components.physical.contribution).toBe(18); // 90 * 0.2

      expect(breakdown.components.academic.score).toBe(75);
      expect(breakdown.components.academic.weight).toBe(15);
      expect(breakdown.components.academic.contribution).toBe(11.25); // 75 * 0.15

      expect(breakdown.components.social.score).toBe(80);
      expect(breakdown.components.social.weight).toBe(15);
      expect(breakdown.components.social.contribution).toBe(12); // 80 * 0.15

      expect(breakdown.components.evaluation.score).toBe(70);
      expect(breakdown.components.evaluation.weight).toBe(10);
      expect(breakdown.components.evaluation.contribution).toBe(7); // 70 * 0.1
    });

    it("calculates correct composite score and star rating", () => {
      const breakdown = ratingService.getRatingBreakdown({
        performanceScore: 95,
        physicalScore: 90,
        academicScore: 85,
        socialScore: 88,
        evaluationScore: 92,
      });

      // Expected composite: (95*0.4) + (90*0.2) + (85*0.15) + (88*0.15) + (92*0.1)
      // = 38 + 18 + 12.75 + 13.2 + 9.2 = 91.15
      expect(breakdown.compositeScore).toBe(91.15);
      expect(breakdown.starRating).toBe(5.0);
      expect(breakdown.tier).toBe("Elite NIL Prospect");
    });

    it("clamps scores in breakdown", () => {
      const breakdown = ratingService.getRatingBreakdown({
        performanceScore: 150,
        physicalScore: 50,
        academicScore: -10,
        socialScore: 75,
        evaluationScore: 200,
      });

      expect(breakdown.components.performance.score).toBe(100);
      expect(breakdown.components.physical.score).toBe(50);
      expect(breakdown.components.academic.score).toBe(0);
      expect(breakdown.components.social.score).toBe(75);
      expect(breakdown.components.evaluation.score).toBe(100);
    });
  });

  describe("integration scenarios", () => {
    it("correctly rates a high-performing athlete", () => {
      const scores = {
        performanceScore: 95,
        physicalScore: 92,
        academicScore: 88,
        socialScore: 90,
        evaluationScore: 93,
      };

      const compositeScore = ratingService.calculateCompositeScore(scores);
      const starRating = ratingService.calculateStarRating(compositeScore);

      expect(compositeScore).toBeGreaterThanOrEqual(90);
      expect(starRating).toBe(5.0);
    });

    it("correctly rates an average athlete", () => {
      const scores = {
        performanceScore: 55,
        physicalScore: 50,
        academicScore: 52,
        socialScore: 48,
        evaluationScore: 53,
      };

      const compositeScore = ratingService.calculateCompositeScore(scores);
      const starRating = ratingService.calculateStarRating(compositeScore);

      expect(compositeScore).toBeGreaterThanOrEqual(50);
      expect(compositeScore).toBeLessThan(60);
      expect(starRating).toBe(3.0);
    });

    it("correctly rates a developmental athlete", () => {
      const scores = {
        performanceScore: 35,
        physicalScore: 40,
        academicScore: 30,
        socialScore: 32,
        evaluationScore: 38,
      };

      const compositeScore = ratingService.calculateCompositeScore(scores);
      const starRating = ratingService.calculateStarRating(compositeScore);

      expect(compositeScore).toBeGreaterThanOrEqual(30);
      expect(compositeScore).toBeLessThan(40);
      expect(starRating).toBe(2.0);
    });
  });
});



================================================
FILE: packages/server/src/controllers/athletes.controller.ts
================================================
import { Request, Response } from "express";
import { Athlete } from "../entity/Athlete";
import { User, UserRole } from "../entity/User";
import { ratingService } from "../services/rating.service";
import { Like, Between } from "typeorm";

export class AthletesController {
  // Whitelist of fields that can be set by users (excludes rating scores and starRating)
  private static readonly ALLOWED_PROFILE_FIELDS = [
    "firstName",
    "lastName",
    "dateOfBirth",
    "bio",
    "profilePictureUrl",
    "hometown",
    "highSchool",
    "college",
    "graduationYear",
    "primarySport",
    "positions",
    "heightFeet",
    "weight",
    "phoneNumber",
    "socialMediaLinks",
    "isPublic",
  ];

  // Helper to sanitize input - only allow whitelisted fields
  private static sanitizeInput(body: any, allowRatingScores = false): any {
    const allowedFields = allowRatingScores
      ? [
          ...AthletesController.ALLOWED_PROFILE_FIELDS,
          "performanceScore",
          "physicalScore",
          "academicScore",
          "socialScore",
          "evaluationScore",
        ]
      : AthletesController.ALLOWED_PROFILE_FIELDS;

    const sanitized: any = {};
    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        sanitized[field] = body[field];
      }
    }
    return sanitized;
  }

  /**
   * Create athlete profile
   * POST /api/v1/athletes
   */
  static async create(req: Request, res: Response) {
    const { userId } = req.session!;

    try {
      // Check if user already has an athlete profile
      const existingAthlete = await Athlete.findOne({ where: { userId } });
      if (existingAthlete) {
        return res.status(400).json({
          error: "User already has an athlete profile",
        });
      }

      // Sanitize input - prevent mass assignment of protected fields
      const sanitizedData = AthletesController.sanitizeInput(req.body);

      // Create athlete profile
      const athlete = Athlete.create({
        userId,
        ...sanitizedData,
      });

      await athlete.save();

      // Calculate initial rating
      await ratingService.updateAthleteRating(athlete.id);

      // Reload to get updated star rating
      const savedAthlete = await Athlete.findOne({
        where: { id: athlete.id },
        relations: ["user"],
      });

      return res.status(201).json({
        athlete: savedAthlete,
      });
    } catch (error: any) {
      console.error("Create athlete error:", error);
      return res.status(500).json({
        error: "Failed to create athlete profile",
      });
    }
  }

  /**
   * Get all athletes (public, with filters)
   * GET /api/v1/athletes?sport=Football&minStars=4&maxStars=5&location=Texas
   */
  static async findAll(req: Request, res: Response) {
    try {
      const {
        sport,
        minStars,
        maxStars,
        location,
        graduationYear,
        limit = "20",
        offset = "0",
      } = req.query;

      const where: any = { isPublic: true };

      // Filter by sport
      if (sport) {
        where.primarySport = Like(`%${sport}%`);
      }

      // Filter by star rating range
      if (minStars || maxStars) {
        where.starRating = Between(
          parseFloat(minStars as string) || 0,
          parseFloat(maxStars as string) || 5
        );
      }

      // Filter by location (hometown, highSchool, or college)
      if (location) {
        // This would need a more complex query with OR conditions
        // For simplicity, we'll filter by hometown
        where.hometown = Like(`%${location}%`);
      }

      // Filter by graduation year
      if (graduationYear) {
        where.graduationYear = parseInt(graduationYear as string);
      }

      const [athletes, total] = await Athlete.findAndCount({
        where,
        relations: ["user"],
        order: {
          starRating: "DESC",
          createdAt: "DESC",
        },
        take: parseInt(limit as string),
        skip: parseInt(offset as string),
      });

      return res.json({
        athletes,
        total,
        limit: parseInt(limit as string),
        offset: parseInt(offset as string),
      });
    } catch (error: any) {
      console.error("Find athletes error:", error);
      return res.status(500).json({
        error: "Failed to fetch athletes",
      });
    }
  }

  /**
   * Search athletes
   * GET /api/v1/athletes/search?q=John&sport=Football
   */
  static async search(req: Request, res: Response) {
    try {
      const { q, sport, minStars, maxStars, limit = "20", offset = "0" } = req.query;

      const where: any = { isPublic: true };

      // Search by name
      if (q) {
        // This is a simplified search - in production you'd want full-text search
        where.firstName = Like(`%${q}%`);
      }

      // Filter by sport
      if (sport) {
        where.primarySport = sport;
      }

      // Filter by star rating
      if (minStars || maxStars) {
        where.starRating = Between(
          parseFloat(minStars as string) || 0,
          parseFloat(maxStars as string) || 5
        );
      }

      const [athletes, total] = await Athlete.findAndCount({
        where,
        relations: ["user", "performanceStats", "videos"],
        order: {
          starRating: "DESC",
        },
        take: parseInt(limit as string),
        skip: parseInt(offset as string),
      });

      return res.json({
        athletes,
        total,
      });
    } catch (error: any) {
      console.error("Search athletes error:", error);
      return res.status(500).json({
        error: "Failed to search athletes",
      });
    }
  }

  /**
   * Get single athlete by ID
   * GET /api/v1/athletes/:id
   */
  static async findOne(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const athlete = await Athlete.findOne({
        where: { id },
        relations: ["user", "performanceStats", "videos"],
      });

      if (!athlete) {
        return res.status(404).json({
          error: "Athlete not found",
        });
      }

      // Check if profile is public or user is owner/admin
      const { userId } = req.session!;
      const isOwner = userId && athlete.userId === userId;
      const user = userId ? await User.findOne({ where: { id: userId } }) : null;
      const isAdmin = user && user.role === UserRole.ADMIN;

      if (!athlete.isPublic && !isOwner && !isAdmin) {
        return res.status(403).json({
          error: "This profile is private",
        });
      }

      return res.json({
        athlete,
      });
    } catch (error: any) {
      console.error("Find athlete error:", error);
      return res.status(500).json({
        error: "Failed to fetch athlete",
      });
    }
  }

  /**
   * Get current user's athlete profile
   * GET /api/v1/athletes/me
   */
  static async getMyProfile(req: Request, res: Response) {
    const { userId } = req.session!;

    try {
      const athlete = await Athlete.findOne({
        where: { userId },
        relations: ["user", "performanceStats", "videos"],
      });

      if (!athlete) {
        return res.status(404).json({
          error: "Athlete profile not found",
        });
      }

      return res.json({
        athlete,
      });
    } catch (error: any) {
      console.error("Get my profile error:", error);
      return res.status(500).json({
        error: "Failed to fetch profile",
      });
    }
  }

  /**
   * Update athlete profile
   * PUT /api/v1/athletes/:id
   */
  static async update(req: Request, res: Response) {
    const { id } = req.params;
    const { userId } = req.session!;

    try {
      const athlete = await Athlete.findOne({ where: { id } });

      if (!athlete) {
        return res.status(404).json({
          error: "Athlete not found",
        });
      }

      // Check permissions
      const user = await User.findOne({ where: { id: userId } });
      const isOwner = athlete.userId === userId;
      const isAdmin = user && user.role === UserRole.ADMIN;

      if (!isOwner && !isAdmin) {
        return res.status(403).json({
          error: "Insufficient permissions",
        });
      }

      // Sanitize input - only admins can update rating scores
      const sanitizedData = AthletesController.sanitizeInput(req.body, isAdmin);

      // Update athlete with sanitized data only
      Object.assign(athlete, sanitizedData);
      await athlete.save();

      // Recalculate rating if score components changed (admin only)
      if (
        isAdmin &&
        (req.body.performanceScore !== undefined ||
          req.body.physicalScore !== undefined ||
          req.body.academicScore !== undefined ||
          req.body.socialScore !== undefined ||
          req.body.evaluationScore !== undefined)
      ) {
        await ratingService.updateAthleteRating(athlete.id);
      }

      // Reload with relations
      const updatedAthlete = await Athlete.findOne({
        where: { id },
        relations: ["user", "performanceStats", "videos"],
      });

      return res.json({
        athlete: updatedAthlete,
      });
    } catch (error: any) {
      console.error("Update athlete error:", error);
      return res.status(500).json({
        error: "Failed to update athlete",
      });
    }
  }

  /**
   * Delete athlete profile
   * DELETE /api/v1/athletes/:id
   */
  static async delete(req: Request, res: Response) {
    const { id } = req.params;
    const { userId } = req.session!;

    try {
      const athlete = await Athlete.findOne({ where: { id } });

      if (!athlete) {
        return res.status(404).json({
          error: "Athlete not found",
        });
      }

      // Check permissions
      const user = await User.findOne({ where: { id: userId } });
      const isOwner = athlete.userId === userId;
      const isAdmin = user && user.role === UserRole.ADMIN;

      if (!isOwner && !isAdmin) {
        return res.status(403).json({
          error: "Insufficient permissions",
        });
      }

      await athlete.remove();

      return res.json({
        message: "Athlete profile deleted successfully",
      });
    } catch (error: any) {
      console.error("Delete athlete error:", error);
      return res.status(500).json({
        error: "Failed to delete athlete",
      });
    }
  }
}



================================================
FILE: packages/server/src/controllers/auth.controller.ts
================================================
import { Request, Response } from "express";
import * as bcrypt from "bcryptjs";
import { User } from "../entity/User";
import { redis } from "../redis";
import {
  userSessionIdPrefix,
  forgotPasswordPrefix,
  redisSessionPrefix,
} from "../constants";
import { sendEmail } from "../utils/sendEmail";
import { createConfirmEmailLink } from "../utils/createConfirmEmailLink";
import { createForgotPasswordLink } from "../utils/createForgotPasswordLink";

export class AuthController {
  /**
   * Register a new user
   * POST /api/v1/auth/register
   */
  // Allowed roles for self-registration (admin cannot be self-assigned)
  private static readonly ALLOWED_REGISTRATION_ROLES = ["athlete", "coach", "brand"];

  static async register(req: Request, res: Response) {
    const { email, password, role } = req.body;

    try {
      // Check if user already exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({
          errors: [{ path: "email", message: "Email already taken" }],
        });
      }

      // Validate and sanitize role - prevent privilege escalation
      const sanitizedRole = AuthController.ALLOWED_REGISTRATION_ROLES.includes(role)
        ? role
        : "athlete";

      // Create user
      const user = User.create({
        email,
        password,
        role: sanitizedRole,
      });

      await user.save();

      // Send confirmation email
      if (process.env.NODE_ENV !== "test") {
        const confirmLink = await createConfirmEmailLink(
          process.env.FRONTEND_HOST!,
          user.id,
          redis
        );
        await sendEmail(email, confirmLink, "confirm");
      }

      return res.status(201).json({
        message: "User registered successfully. Please check your email to confirm.",
        userId: user.id,
      });
    } catch (error: any) {
      console.error("Register error:", error);
      return res.status(500).json({
        error: "Failed to register user",
      });
    }
  }

  /**
   * Login user
   * POST /api/v1/auth/login
   */
  static async login(req: Request, res: Response) {
    const { email, password } = req.body;

    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return res.status(400).json({
          errors: [
            {
              path: "email",
              message: "Invalid email or password",
            },
          ],
        });
      }

      // Check if email is confirmed
      if (!user.confirmed) {
        return res.status(400).json({
          errors: [
            {
              path: "email",
              message: "Please confirm your email before logging in",
            },
          ],
        });
      }

      // Check if account is locked
      if (user.forgotPasswordLocked) {
        return res.status(400).json({
          errors: [
            {
              path: "email",
              message: "Account is locked. Please reset your password.",
            },
          ],
        });
      }

      // Verify password
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(400).json({
          errors: [
            {
              path: "password",
              message: "Invalid email or password",
            },
          ],
        });
      }

      // Set session
      req.session!.userId = user.id;

      // Store session ID in Redis for logout
      await redis.lpush(`${userSessionIdPrefix}${user.id}`, req.sessionID);

      return res.json({
        message: "Login successful",
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          confirmed: user.confirmed,
        },
      });
    } catch (error: any) {
      console.error("Login error:", error);
      return res.status(500).json({
        error: "Failed to login",
      });
    }
  }

  /**
   * Logout user
   * POST /api/v1/auth/logout
   */
  static async logout(req: Request, res: Response) {
    const { userId } = req.session!;

    if (!userId) {
      return res.status(400).json({
        error: "Not logged in",
      });
    }

    try {
      // Remove all user sessions from Redis
      const sessionIds = await redis.lrange(
        `${userSessionIdPrefix}${userId}`,
        0,
        -1
      );

      const promises: Promise<any>[] = [];
      sessionIds.forEach((sessionId: string) => {
        promises.push(redis.del(`${redisSessionPrefix}${sessionId}`));
      });

      await Promise.all(promises);

      // Clear the session list
      await redis.del(`${userSessionIdPrefix}${userId}`);

      return res.json({
        message: "Logout successful",
      });
    } catch (error: any) {
      console.error("Logout error:", error);
      return res.status(500).json({
        error: "Failed to logout",
      });
    }
  }

  /**
   * Get current user
   * GET /api/v1/auth/me
   */
  static async me(req: Request, res: Response) {
    const { userId } = req.session!;

    if (!userId) {
      return res.status(401).json({
        error: "Not authenticated",
      });
    }

    try {
      const user = await User.findOne({
        where: { id: userId },
        relations: ["athlete"],
      });

      if (!user) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      return res.json({
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          confirmed: user.confirmed,
          athlete: user.athlete,
        },
      });
    } catch (error: any) {
      console.error("Me error:", error);
      return res.status(500).json({
        error: "Failed to get user",
      });
    }
  }

  /**
   * Request password reset
   * POST /api/v1/auth/forgot-password
   */
  static async forgotPassword(req: Request, res: Response) {
    const { email } = req.body;

    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        // Don't reveal that user doesn't exist
        return res.json({
          message: "If the email exists, a reset link has been sent",
        });
      }

      // Lock the account
      user.forgotPasswordLocked = true;
      await user.save();

      // Create reset link
      const resetLink = await createForgotPasswordLink(
        process.env.FRONTEND_HOST!,
        user.id,
        redis
      );

      // Send email
      if (process.env.NODE_ENV !== "test") {
        await sendEmail(email, resetLink, "forgot-password");
      }

      return res.json({
        message: "If the email exists, a reset link has been sent",
        ...(process.env.NODE_ENV === "test" && { resetLink }),
      });
    } catch (error: any) {
      console.error("Forgot password error:", error);
      return res.status(500).json({
        error: "Failed to process request",
      });
    }
  }

  /**
   * Reset password with token
   * POST /api/v1/auth/reset-password
   */
  static async resetPassword(req: Request, res: Response) {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        errors: [{ path: "token", message: "Token and password required" }],
      });
    }

    // Validate password strength
    if (newPassword.length < 8) {
      return res.status(400).json({
        errors: [{ path: "newPassword", message: "Password must be at least 8 characters" }],
      });
    }

    try {
      // Get user ID from Redis
      const userId = await redis.get(`${forgotPasswordPrefix}${token}`);

      if (!userId) {
        return res.status(400).json({
          errors: [
            {
              path: "token",
              message: "Invalid or expired reset token",
            },
          ],
        });
      }

      const user = await User.findOne({ where: { id: userId } });

      if (!user) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      // Delete the token
      await redis.del(`${forgotPasswordPrefix}${token}`);

      // Update password (will be hashed by BeforeInsert hook won't run, so hash manually)
      user.password = await bcrypt.hash(newPassword, 10);
      user.forgotPasswordLocked = false;
      await user.save();

      // Clear all user sessions
      const sessionIds = await redis.lrange(
        `${userSessionIdPrefix}${user.id}`,
        0,
        -1
      );

      const promises: Promise<any>[] = [];
      sessionIds.forEach((sessionId: string) => {
        promises.push(redis.del(`${redisSessionPrefix}${sessionId}`));
      });

      await Promise.all(promises);
      await redis.del(`${userSessionIdPrefix}${user.id}`);

      return res.json({
        message: "Password reset successfully",
      });
    } catch (error: any) {
      console.error("Reset password error:", error);
      return res.status(500).json({
        error: "Failed to reset password",
      });
    }
  }
}



================================================
FILE: packages/server/src/controllers/ratings.controller.ts
================================================
import { Request, Response } from "express";
import { Athlete } from "../entity/Athlete";
import { User, UserRole } from "../entity/User";
import { ratingService } from "../services/rating.service";

export class RatingsController {
  /**
   * Update rating components for an athlete
   * PUT /api/v1/ratings/:athleteId
   */
  static async updateRating(req: Request, res: Response) {
    const { athleteId } = req.params;
    const { userId } = req.session!;

    try {
      const athlete = await Athlete.findOne({ where: { id: athleteId } });

      if (!athlete) {
        return res.status(404).json({
          error: "Athlete not found",
        });
      }

      // Check permissions (owner or admin)
      const user = await User.findOne({ where: { id: userId } });
      const isOwner = athlete.userId === userId;
      const isAdmin = user && user.role === UserRole.ADMIN;

      if (!isOwner && !isAdmin) {
        return res.status(403).json({
          error: "Insufficient permissions",
        });
      }

      // Update rating components
      if (req.body.performanceScore !== undefined) {
        athlete.performanceScore = req.body.performanceScore;
      }
      if (req.body.physicalScore !== undefined) {
        athlete.physicalScore = req.body.physicalScore;
      }
      if (req.body.academicScore !== undefined) {
        athlete.academicScore = req.body.academicScore;
      }
      if (req.body.socialScore !== undefined) {
        athlete.socialScore = req.body.socialScore;
      }
      if (req.body.evaluationScore !== undefined) {
        athlete.evaluationScore = req.body.evaluationScore;
      }

      await athlete.save();

      // Recalculate star rating
      await ratingService.updateAthleteRating(athlete.id);

      // Reload athlete
      const updatedAthlete = await Athlete.findOne({
        where: { id: athleteId },
      });

      return res.json({
        athlete: updatedAthlete,
        message: "Rating updated successfully",
      });
    } catch (error: any) {
      console.error("Update rating error:", error);
      return res.status(500).json({
        error: "Failed to update rating",
      });
    }
  }

  /**
   * Recalculate star rating for an athlete (admin only)
   * POST /api/v1/ratings/calculate/:athleteId
   */
  static async recalculateRating(req: Request, res: Response) {
    const { athleteId } = req.params;

    try {
      const athlete = await ratingService.updateAthleteRating(athleteId);

      return res.json({
        athlete,
        message: "Rating recalculated successfully",
      });
    } catch (error: any) {
      console.error("Recalculate rating error:", error);

      if (error.message === "Athlete not found") {
        return res.status(404).json({
          error: "Athlete not found",
        });
      }

      return res.status(500).json({
        error: "Failed to recalculate rating",
      });
    }
  }

  /**
   * Get rating breakdown for an athlete
   * GET /api/v1/ratings/:athleteId/breakdown
   */
  static async getRatingBreakdown(req: Request, res: Response) {
    const { athleteId } = req.params;

    try {
      const athlete = await Athlete.findOne({ where: { id: athleteId } });

      if (!athlete) {
        return res.status(404).json({
          error: "Athlete not found",
        });
      }

      // Check if profile is public or user has access
      const { userId } = req.session!;
      const isOwner = userId && athlete.userId === userId;
      const user = userId
        ? await User.findOne({ where: { id: userId } })
        : null;
      const isAdmin = user && user.role === UserRole.ADMIN;

      if (!athlete.isPublic && !isOwner && !isAdmin) {
        return res.status(403).json({
          error: "This profile is private",
        });
      }

      // Get rating breakdown
      const breakdown = ratingService.getRatingBreakdown({
        performanceScore: athlete.performanceScore,
        physicalScore: athlete.physicalScore,
        academicScore: athlete.academicScore,
        socialScore: athlete.socialScore,
        evaluationScore: athlete.evaluationScore,
      });

      return res.json({
        athleteId: athlete.id,
        athleteName: `${athlete.firstName} ${athlete.lastName}`,
        breakdown,
      });
    } catch (error: any) {
      console.error("Get rating breakdown error:", error);
      return res.status(500).json({
        error: "Failed to get rating breakdown",
      });
    }
  }
}



================================================
FILE: packages/server/src/entity/Athlete.ts
================================================
import {
  Entity,
  Column,
  BaseEntity,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "./User";
import { PerformanceStat } from "./PerformanceStat";
import { Video } from "./Video";

@Entity("athletes")
export class Athlete extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // Relationship to User
  @Column("uuid")
  userId: string;

  @ManyToOne(() => User, (user) => user.athlete)
  user: User;

  // Profile Information
  @Column("varchar", { length: 100 })
  firstName: string;

  @Column("varchar", { length: 100 })
  lastName: string;

  @Column("date", { nullable: true })
  dateOfBirth: Date | null;

  @Column("text", { nullable: true })
  bio: string | null;

  @Column("text", { nullable: true })
  profilePictureUrl: string | null;

  @Column("varchar", { length: 100, nullable: true })
  hometown: string | null;

  @Column("varchar", { length: 100, nullable: true })
  highSchool: string | null;

  @Column("varchar", { length: 100, nullable: true })
  college: string | null;

  @Column("int", { nullable: true })
  graduationYear: number | null;

  // Sports Information
  @Column("varchar", { length: 50 })
  primarySport: string;

  @Column("text", { array: true, default: "{}" })
  positions: string[];

  @Column("varchar", { length: 50, nullable: true })
  heightFeet: string | null; // e.g., "6'2"

  @Column("int", { nullable: true })
  weight: number | null;

  // Contact/Social
  @Column("varchar", { length: 100, nullable: true })
  phoneNumber: string | null;

  @Column("text", { array: true, default: "{}" })
  socialMediaLinks: string[];

  // Rating Components (0-100 scale)
  @Column("decimal", { precision: 5, scale: 2, default: 0 })
  performanceScore: number;

  @Column("decimal", { precision: 5, scale: 2, default: 0 })
  physicalScore: number;

  @Column("decimal", { precision: 5, scale: 2, default: 0 })
  academicScore: number;

  @Column("decimal", { precision: 5, scale: 2, default: 0 })
  socialScore: number;

  @Column("decimal", { precision: 5, scale: 2, default: 0 })
  evaluationScore: number;

  // Calculated Star Rating (1-5)
  @Column("decimal", { precision: 3, scale: 2, default: 0 })
  starRating: number;

  // Metadata
  @Column("boolean", { default: true })
  isPublic: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => PerformanceStat, (stat) => stat.athlete)
  performanceStats: PerformanceStat[];

  @OneToMany(() => Video, (video) => video.athlete)
  videos: Video[];
}



================================================
FILE: packages/server/src/entity/Listing.ts
================================================
import {
  Entity,
  Column,
  BaseEntity,
  PrimaryGeneratedColumn,
  ManyToOne
} from "typeorm";
import { User } from "./User";

@Entity("listings")
export class Listing extends BaseEntity {
  @PrimaryGeneratedColumn("uuid") id: string;

  @Column("varchar", { length: 100 })
  name: string;

  @Column("varchar", { length: 100 })
  category: string;

  @Column("text", { nullable: true })
  pictureUrl: string;

  @Column("varchar", { length: 255 })
  description: string;

  @Column("int") price: number;

  @Column("int") beds: number;

  @Column("int") guests: number;

  @Column("double precision") latitude: number;

  @Column("double precision") longitude: number;

  @Column("text", { array: true })
  amenities: string[];

  @Column("uuid") userId: string;

  @ManyToOne(() => User, user => user.listings)
  user: User;
}



================================================
FILE: packages/server/src/entity/Message.ts
================================================
import {
  Entity,
  Column,
  BaseEntity,
  PrimaryGeneratedColumn,
  ManyToOne
} from "typeorm";
import { User } from "./User";
import { Listing } from "./Listing";

@Entity("messages")
export class Message extends BaseEntity {
  @PrimaryGeneratedColumn("uuid") id: string;

  @Column("text") text: string;

  @Column("uuid") userId: string;

  @ManyToOne(() => User)
  user: User;

  @Column("uuid") listingId: string;

  @ManyToOne(() => Listing)
  listing: Listing;
}



================================================
FILE: packages/server/src/entity/PerformanceStat.ts
================================================
import {
  Entity,
  Column,
  BaseEntity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { Athlete } from "./Athlete";

@Entity("performance_stats")
export class PerformanceStat extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // Relationship to Athlete
  @Column("uuid")
  athleteId: string;

  @ManyToOne(() => Athlete, (athlete) => athlete.performanceStats)
  athlete: Athlete;

  // Stat Information
  @Column("varchar", { length: 100 })
  statName: string; // e.g., "40-yard dash", "Vertical Jump", "Bench Press"

  @Column("varchar", { length: 50 })
  statValue: string; // e.g., "4.5", "35", "225"

  @Column("varchar", { length: 50, nullable: true })
  unit: string | null; // e.g., "seconds", "inches", "lbs"

  @Column("date", { nullable: true })
  recordedDate: Date | null;

  @Column("varchar", { length: 100, nullable: true })
  eventName: string | null; // e.g., "Nike Camp 2024", "State Championship Combine"

  @CreateDateColumn()
  createdAt: Date;
}



================================================
FILE: packages/server/src/entity/User.ts
================================================
import * as bcrypt from "bcryptjs";
import {
  Entity,
  Column,
  BaseEntity,
  PrimaryGeneratedColumn,
  BeforeInsert,
  OneToMany,
  OneToOne
} from "typeorm";
import { Listing } from "./Listing";
import { Athlete } from "./Athlete";

export enum UserRole {
  ATHLETE = "athlete",
  COACH = "coach",
  BRAND = "brand",
  ADMIN = "admin"
}

@Entity("users")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn("uuid") id: string;

  @Column("varchar", { length: 255 })
  email: string;

  @Column("text") password: string;

  @Column("boolean", { default: false })
  confirmed: boolean;

  @Column("boolean", { default: false })
  forgotPasswordLocked: boolean;

  @Column({
    type: "enum",
    enum: UserRole,
    default: UserRole.ATHLETE
  })
  role: UserRole;

  @OneToMany(() => Listing, listing => listing.user)
  listings: Listing[];

  @OneToOne(() => Athlete, athlete => athlete.user)
  athlete: Athlete;

  @BeforeInsert()
  async hashPasswordBeforeInsert() {
    this.password = await bcrypt.hash(this.password, 10);
  }
}



================================================
FILE: packages/server/src/entity/Video.ts
================================================
import {
  Entity,
  Column,
  BaseEntity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { Athlete } from "./Athlete";

@Entity("videos")
export class Video extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  // Relationship to Athlete
  @Column("uuid")
  athleteId: string;

  @ManyToOne(() => Athlete, (athlete) => athlete.videos)
  athlete: Athlete;

  // Video Information
  @Column("text")
  videoUrl: string; // URL to video (YouTube, Vimeo, Hudl, or uploaded file)

  @Column("varchar", { length: 255, nullable: true })
  title: string | null;

  @Column("text", { nullable: true })
  description: string | null;

  @Column("varchar", { length: 50, nullable: true })
  videoType: string | null; // "highlight", "training", "interview", "game"

  @CreateDateColumn()
  createdAt: Date;
}



================================================
FILE: packages/server/src/loaders/UserLoader.ts
================================================
import * as DataLoader from "dataloader";
import { User } from "../entity/User";

type BatchUser = (ids: string[]) => Promise<User[]>;

// [1, 2, ....]
// users = [{id: 2, name: 'bob'}, {id: 1, name: "tom"}]
/*
{
  1: {...},
  2: {...}
}

*/

const batchUsers: BatchUser = async ids => {
  // 1 sql call
  // to get all users
  const users = await User.findByIds(ids);

  const userMap: { [key: string]: User } = {};
  users.forEach(u => {
    userMap[u.id] = u;
  });

  return ids.map(id => userMap[id]);
};

export const userLoader = () => new DataLoader<string, User>(batchUsers);



================================================
FILE: packages/server/src/middleware/auth.middleware.ts
================================================
import { Request, Response, NextFunction } from "express";

/**
 * Middleware to require authentication
 * Checks if user is logged in via session
 */
export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({
      error: "Authentication required",
    });
  }
  next();
};



================================================
FILE: packages/server/src/middleware/errorHandler.middleware.ts
================================================
import { Request, Response, NextFunction } from "express";

/**
 * Global error handler middleware
 * Catches all errors and returns consistent JSON response
 */
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Error:", err);

  // Default error response
  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Internal server error";

  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};



================================================
FILE: packages/server/src/middleware/role.middleware.ts
================================================
import { Request, Response, NextFunction } from "express";
import { User, UserRole } from "../entity/User";

/**
 * Middleware to require specific user role(s)
 * Must be used after requireAuth middleware
 */
export const requireRole = (...roles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        error: "Authentication required",
      });
    }

    try {
      const user = await User.findOne({ where: { id: req.session.userId } });

      if (!user) {
        return res.status(401).json({
          error: "User not found",
        });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({
          error: "Insufficient permissions",
        });
      }

      // Attach user to request for use in controllers
      (req as any).user = user;

      next();
    } catch (error) {
      return res.status(500).json({
        error: "Internal server error",
      });
    }
  };
};



================================================
FILE: packages/server/src/middleware/validation.middleware.ts
================================================
import { Request, Response, NextFunction } from "express";
import { Schema } from "yup";
import { formatYupError } from "../utils/formatYupError";

/**
 * Middleware to validate request body against a Yup schema
 */
export const validate = (schema: Schema<any>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.validate(req.body, { abortEarly: false });
      next();
    } catch (err: any) {
      return res.status(400).json({
        errors: formatYupError(err),
      });
    }
  };
};



================================================
FILE: packages/server/src/migration/1531437372575-ListingTable.ts
================================================
import {MigrationInterface, QueryRunner} from "typeorm";

export class listingTable1531437372575 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`CREATE TABLE "listings" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(100) NOT NULL, "pictureUrl" text NOT NULL, "description" character varying(255) NOT NULL, "price" integer NOT NULL, "beds" integer NOT NULL, "guests" integer NOT NULL, "latitude" double precision NOT NULL, "longitude" double precision NOT NULL, "amenities" text array NOT NULL, CONSTRAINT "PK_520ecac6c99ec90bcf5a603cdcb" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`DROP TABLE "listings"`);
    }

}



================================================
FILE: packages/server/src/migration/1531437838812-ListingUser.ts
================================================
import {MigrationInterface, QueryRunner} from "typeorm";

export class listingUser1531437838812 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`ALTER TABLE "listings" ADD "userId" uuid`);
        await queryRunner.query(`ALTER TABLE "listings" ADD CONSTRAINT "FK_45d5c4642c4cad0229da0ec22e7" FOREIGN KEY ("userId") REFERENCES "users"("id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<any> {
        await queryRunner.query(`ALTER TABLE "listings" DROP CONSTRAINT "FK_45d5c4642c4cad0229da0ec22e7"`);
        await queryRunner.query(`ALTER TABLE "listings" DROP COLUMN "userId"`);
    }

}



================================================
FILE: packages/server/src/migration/1531438091342-ListingUser.ts
================================================
import { MigrationInterface, QueryRunner } from "typeorm";

export class listingUser1531438091342 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<any> {
    await queryRunner.query(
      `ALTER TABLE "listings" DROP CONSTRAINT "FK_45d5c4642c4cad0229da0ec22e7"`
    );
    await queryRunner.query(
      `ALTER TABLE "listings" RENAME COLUMN "userId" TO "ownerId"`
    );
    await queryRunner.query(
      `ALTER TABLE "listings" ALTER COLUMN "ownerId" SET NOT NULL`
    );
    await queryRunner.query(
      `ALTER TABLE "listings" ADD CONSTRAINT "FK_c3dc0ba6b57c545899ab3187ea9" FOREIGN KEY ("ownerId") REFERENCES "users"("id")`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<any> {
    await queryRunner.query(
      `ALTER TABLE "listings" DROP CONSTRAINT "FK_c3dc0ba6b57c545899ab3187ea9"`
    );
    await queryRunner.query(
      `ALTER TABLE "listings" ALTER COLUMN "ownerId" DROP NOT NULL`
    );
    await queryRunner.query(
      `ALTER TABLE "listings" RENAME COLUMN "ownerId" TO "userId"`
    );
    await queryRunner.query(
      `ALTER TABLE "listings" ADD CONSTRAINT "FK_45d5c4642c4cad0229da0ec22e7" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }
}



================================================
FILE: packages/server/src/modules/date/resolvers.ts
================================================
import { GraphQLScalarType } from "graphql";
import { Kind } from "graphql/language";
import { IResolvers } from "graphql-yoga/dist/types";

export const resolvers: IResolvers = {
  MyDateTime: new GraphQLScalarType({
    name: "MyDateTime",
    description: "Date custom scalar type",
    parseValue(value) {
      return new Date(value); // value from the client
    },
    serialize(value) {
      return value.getTime(); // value sent to the client
    },
    parseLiteral(ast) {
      if (ast.kind === Kind.INT) {
        return new Date(ast.value); // ast value is always in string format
      }
      return null;
    }
  }) as any,
  Query: {
    currentDate: () => new Date()
  }
};



================================================
FILE: packages/server/src/modules/date/schema.graphql
================================================
scalar MyDateTime

type Query {
  currentDate: MyDateTime!
}



================================================
FILE: packages/server/src/modules/listing/create/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Listing } from "../../../entity/Listing";
import { processUpload } from "../shared/processUpload";
import { listingCacheKey } from "../../../constants";
// import { isAuthenticated } from "../../shared/isAuthenticated";

// house.png
// aseq2-house.png
// image/png
// image/jpeg
// ['image', 'jpeg']
// 'jpeg'

export const resolvers: ResolverMap = {
  Mutation: {
    createListing: async (
      _,
      { input: { picture, ...data } },
      { session, redis }
    ) => {
      // isAuthenticated(session);
      const pictureUrl = picture ? await processUpload(picture) : null;

      const listing = await Listing.create({
        ...data,
        pictureUrl,
        userId: session.userId
      }).save();

      redis.lpush(listingCacheKey, JSON.stringify(listing));

      return true;
    }
  }
};



================================================
FILE: packages/server/src/modules/listing/create/schema.graphql
================================================
scalar Upload

input CreateListingInput {
  name: String!
  picture: Upload
  category: String!
  description: String!
  price: Int!
  beds: Int!
  guests: Int!
  latitude: Float!
  longitude: Float!
  amenities: [String!]!
}

type Mutation {
  createListing(input: CreateListingInput!): Boolean!
}



================================================
FILE: packages/server/src/modules/listing/delete/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Listing } from "../../../entity/Listing";
// import { isAuthenticated } from "../../shared/isAuthenticated";

export const resolvers: ResolverMap = {
  Mutation: {
    deleteListing: async (_, { id }, { session }) => {
      // isAuthenticated(session);

      const listing = await Listing.findOne({ where: { id } });

      if (!listing) {
        throw new Error("does not exist");
      }

      if (session.userId !== listing.userId) {
        // log message
        console.log(
          `this user ${
            session.userId
          } is trying to delete a listing they don't own`
        );
        throw new Error("not authorized");
      }

      await Listing.remove(listing);

      return true;
    }
  }
};



================================================
FILE: packages/server/src/modules/listing/delete/schema.graphql
================================================
type Mutation {
  deleteListing(id: String!): Boolean!
}



================================================
FILE: packages/server/src/modules/listing/find/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { listingCacheKey } from "../../../constants";

export const resolvers: ResolverMap = {
  Listing: {
    pictureUrl: (parent, _, { url }) => {
      if (!parent.pictureUrl) {
        return parent.pictureUrl;
      }
      if (parent.pictureUrl.includes("http")) {
        return parent.pictureUrl;
      }
      return `${url}/images/${parent.pictureUrl}`;
    },
    owner: ({ userId }, _, { userLoader }) => userLoader.load(userId)
  },
  Query: {
    findListings: async (_, __, { redis }) => {
      const listings = (await redis.lrange(listingCacheKey, 0, -1)) || [];
      return listings.map((x: string) => JSON.parse(x));
    }
  }
};



================================================
FILE: packages/server/src/modules/listing/find/schema.graphql
================================================
type Listing {
  id: ID!
  name: String!
  category: String!
  description: String!
  price: Int!
  beds: Int!
  guests: Int!
  latitude: Float!
  longitude: Float!
  amenities: [String!]!
  pictureUrl: String
  owner: User!
}

type Query {
  findListings: [Listing!]!
}



================================================
FILE: packages/server/src/modules/listing/search/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Listing } from "../../../entity/Listing";
import { getConnection } from "typeorm";

export const resolvers: ResolverMap = {
  Query: {
    searchListings: async (
      _,
      { input: { name, guests, beds }, limit, offset }
    ) => {
      let listingQB = getConnection()
        .getRepository(Listing)
        .createQueryBuilder("l");
      if (guests) {
        listingQB = listingQB.andWhere("l.guests = :guests", { guests });
      }
      if (beds) {
        listingQB = listingQB.andWhere("l.beds = :beds", { beds });
      }
      if (name) {
        listingQB = listingQB.andWhere("l.name ilike :name", {
          name: `%${name}%`
        });
      }

      return listingQB
        .take(limit)
        .skip(offset)
        .getMany();
    }
  }
};



================================================
FILE: packages/server/src/modules/listing/search/schema.graphql
================================================
input SearchListingsInput {
  guests: Int
  beds: Int
  name: String
}

type Query {
  searchListings(
    input: SearchListingsInput
    offset: Int!
    limit: Int!
  ): [Listing!]!
}



================================================
FILE: packages/server/src/modules/listing/shared/processUpload.ts
================================================
import * as shortid from "shortid";
import { createWriteStream } from "fs";

const storeUpload = async (stream: any, mimetype: string): Promise<any> => {
  // aseq2
  const extension = mimetype.split("/")[1];
  const id = `${shortid.generate()}.${extension}`;
  const path = `images/${id}`;

  return new Promise((resolve, reject) =>
    stream
      .pipe(createWriteStream(path))
      .on("finish", () => resolve({ id, path }))
      .on("error", reject)
  );
};

export const processUpload = async (upload: any) => {
  const { stream, mimetype } = await upload;
  const { id } = await storeUpload(stream, mimetype);
  return id;
};



================================================
FILE: packages/server/src/modules/listing/update/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Listing } from "../../../entity/Listing";
import { processUpload } from "../shared/processUpload";
import { getConnection } from "typeorm";
import { listingCacheKey } from "../../../constants";
// import { isAuthenticated } from "../../shared/isAuthenticated";

// house.png
// aseq2-house.png
// image/png
// image/jpeg
// ['image', 'jpeg']
// 'jpeg'

export const resolvers: ResolverMap = {
  Mutation: {
    updateListing: async (
      _,
      { listingId, input: { picture, ...data } },
      { redis }
    ) => {
      // isAuthenticated(session);
      // 1. user uploads a new picture
      if (picture) {
        data.pictureUrl = await processUpload(picture);
      }

      // 2. user remove picture
      // 3. do nothing

      const {
        raw: [newListing]
      } = await getConnection()
        .createQueryBuilder()
        .update(Listing)
        .set(data)
        .where("id = :id", { id: listingId })
        .returning("*")
        .execute();

      const listings = await redis.lrange(listingCacheKey, 0, -1);
      const idx = listings.findIndex(
        (x: string) => JSON.parse(x).id === listingId
      );
      await redis.lset(listingCacheKey, idx, JSON.stringify(newListing));

      return true;
    }
  }
};



================================================
FILE: packages/server/src/modules/listing/update/schema.graphql
================================================
input UpdateListingInput {
  name: String
  picture: Upload
  pictureUrl: String
  category: String
  description: String
  price: Int
  beds: Int
  guests: Int
  latitude: Float
  longitude: Float
  amenities: [String!]
}

type Mutation {
  updateListing(listingId: String!, input: UpdateListingInput!): Boolean!
}



================================================
FILE: packages/server/src/modules/listing/view/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Listing } from "../../../entity/Listing";

export const resolvers: ResolverMap = {
  Query: {
    viewListing: async (_, { id }) => {
      return Listing.findOne({ where: { id } });
    }
  }
};



================================================
FILE: packages/server/src/modules/listing/view/schema.graphql
================================================
type Query {
  viewListing(id: String!): Listing
}



================================================
FILE: packages/server/src/modules/message/create/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Message } from "../../../entity/Message";
import { PUBSUB_NEW_MESSAGE } from "../shared/constants";

export const resolvers: ResolverMap = {
  Mutation: {
    createMessage: async (_, { message }, { session, pubsub }) => {
      const dbMessage = await Message.create({
        ...message,
        userId: session.userId
      }).save();

      pubsub.publish(PUBSUB_NEW_MESSAGE, {
        newMessage: dbMessage
      });

      return true;
    }
  }
};



================================================
FILE: packages/server/src/modules/message/create/schema.graphql
================================================
input MessageInput {
  text: String!
  listingId: String!
}

type Mutation {
  createMessage(message: MessageInput!): Boolean!
}



================================================
FILE: packages/server/src/modules/message/find/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { Message } from "../../../entity/Message";

export const resolvers: ResolverMap = {
  Message: {
    user: ({ userId }, _, { userLoader }) => userLoader.load(userId)
  },
  Query: {
    messages: async (_, { listingId }, { session }) => {
      return Message.find({
        where: {
          listingId,
          userId: session.userId
        }
      });
    }
  }
};



================================================
FILE: packages/server/src/modules/message/find/schema.graphql
================================================
type Message {
  text: String!
  user: User!
  listingId: String!
}

type Query {
  messages(listingId: String!): [Message!]!
}



================================================
FILE: packages/server/src/modules/message/newMessage/resolvers.ts
================================================
import { withFilter } from "graphql-yoga";

import { ResolverMap } from "../../../types/graphql-utils";
import { PUBSUB_NEW_MESSAGE } from "../shared/constants";

export const resolvers: ResolverMap = {
  Subscription: {
    newMessage: {
      subscribe: withFilter(
        (_, __, { pubsub }) => pubsub.asyncIterator(PUBSUB_NEW_MESSAGE),
        (payload, variables) => {
          return payload.newMessage.listingId === variables.listingId;
        }
      )
    }
  }
};



================================================
FILE: packages/server/src/modules/message/newMessage/schema.graphql
================================================
type Subscription {
  newMessage(listingId: String!): Message!
}



================================================
FILE: packages/server/src/modules/message/shared/constants.ts
================================================
export const PUBSUB_NEW_MESSAGE = "PUBSUB_NEW_MESSAGE ";



================================================
FILE: packages/server/src/modules/shared/isAuthenticated.ts
================================================
import { Session } from "../../types/graphql-utils";

export const isAuthenticated = (session: Session) => {
  if (!session.userId) {
    // user is not logged in
    throw new Error("not authenticated");
  }
};



================================================
FILE: packages/server/src/modules/user/forgotPassword/errorMessages.ts
================================================
export const expiredKeyError = "key has expired";
export const userNotFoundError = "could not find user with that email";



================================================
FILE: packages/server/src/modules/user/forgotPassword/forgotPassword.test.ts
================================================
import { Connection } from "typeorm";
import * as Redis from "ioredis";
import * as faker from "faker";
import { passwordNotLongEnough } from "@abb/common";

import { User } from "../../../entity/User";
import { TestClient } from "../../../utils/TestClient";
import { createForgotPasswordLink } from "../../../utils/createForgotPasswordLink";
import { forgotPasswordLockAccount } from "../../../utils/forgotPasswordLockAccount";
import { expiredKeyError } from "./errorMessages";
import { forgotPasswordLockedError } from "../login/errorMessages";
import { createTestConn } from "../../../testUtils/createTestConn";

let conn: Connection;
export const redis = new Redis();
faker.seed(Date.now() + 0);
const email = faker.internet.email();
const password = faker.internet.password();
const newPassword = faker.internet.password();

let userId: string;
beforeAll(async () => {
  conn = await createTestConn();
  const user = await User.create({
    email,
    password,
    confirmed: true
  }).save();
  userId = user.id;
});

afterAll(async () => {
  conn.close();
});

describe("forgot password", () => {
  test("make sure it works", async () => {
    const client = new TestClient(process.env.TEST_HOST as string);

    // lock account
    await forgotPasswordLockAccount(userId, redis);
    const url = await createForgotPasswordLink("", userId, redis);

    const parts = url.split("/");
    const key = parts[parts.length - 1];

    // make sure you can't login to locked account
    expect(await client.login(email, password)).toEqual({
      data: {
        login: [
          {
            path: "email",
            message: forgotPasswordLockedError
          }
        ]
      }
    });

    // try changing to a password that's too short
    expect(await client.forgotPasswordChange("a", key)).toEqual({
      data: {
        forgotPasswordChange: [
          {
            path: "newPassword",
            message: passwordNotLongEnough
          }
        ]
      }
    });

    const response = await client.forgotPasswordChange(newPassword, key);

    expect(response.data).toEqual({
      forgotPasswordChange: null
    });

    // make sure redis key expires after password change
    expect(
      await client.forgotPasswordChange(faker.internet.password(), key)
    ).toEqual({
      data: {
        forgotPasswordChange: [
          {
            path: "key",
            message: expiredKeyError
          }
        ]
      }
    });

    expect(await client.login(email, newPassword)).toEqual({
      data: {
        login: null
      }
    });
  });
});



================================================
FILE: packages/server/src/modules/user/forgotPassword/resolvers.ts
================================================
import * as bcrypt from "bcryptjs";
import { changePasswordSchema } from "@abb/common";

import { ResolverMap } from "../../../types/graphql-utils";
import { createForgotPasswordLink } from "../../../utils/createForgotPasswordLink";
import { User } from "../../../entity/User";
import { expiredKeyError } from "./errorMessages";
import { forgotPasswordPrefix } from "../../../constants";
import { formatYupError } from "../../../utils/formatYupError";
import { sendEmail } from "../../../utils/sendEmail";

export const resolvers: ResolverMap = {
  Mutation: {
    sendForgotPasswordEmail: async (
      _,
      { email }: GQL.ISendForgotPasswordEmailOnMutationArguments,
      { redis }
    ) => {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return { ok: true };
        // return [
        //   {
        //     path: "email",
        //     message: userNotFoundError
        //   }
        // ];
      }

      // await forgotPasswordLockAccount(user.id, redis);
      const url = await createForgotPasswordLink(
        process.env.FRONTEND_HOST as string,
        user.id,
        redis
      );
      await sendEmail(email, url, "reset password");
      return true;
    },
    forgotPasswordChange: async (
      _,
      { newPassword, key }: GQL.IForgotPasswordChangeOnMutationArguments,
      { redis }
    ) => {
      const redisKey = `${forgotPasswordPrefix}${key}`;

      const userId = await redis.get(redisKey);
      if (!userId) {
        return [
          {
            path: "newPassword",
            message: expiredKeyError
          }
        ];
      }

      try {
        await changePasswordSchema.validate(
          { newPassword },
          { abortEarly: false }
        );
      } catch (err) {
        return formatYupError(err);
      }

      const hashedPassword = await bcrypt.hash(newPassword, 10);

      const updatePromise = User.update(
        { id: userId },
        {
          forgotPasswordLocked: false,
          password: hashedPassword
        }
      );

      const deleteKeyPromise = redis.del(redisKey);

      await Promise.all([updatePromise, deleteKeyPromise]);

      return null;
    }
  }
};



================================================
FILE: packages/server/src/modules/user/forgotPassword/schema.graphql
================================================
type Mutation {
  sendForgotPasswordEmail(email: String!): Boolean
  forgotPasswordChange(newPassword: String!, key: String!): [Error!]
}



================================================
FILE: packages/server/src/modules/user/login/errorMessages.ts
================================================
export const invalidLogin = "invalid login";
export const confirmEmailError = "please confirm your email";
export const forgotPasswordLockedError = "account is locked";



================================================
FILE: packages/server/src/modules/user/login/login.test.ts
================================================
import { Connection } from "typeorm";
import * as faker from "faker";

import { invalidLogin, confirmEmailError } from "./errorMessages";
import { User } from "../../../entity/User";
import { TestClient } from "../../../utils/TestClient";
import { createTestConn } from "../../../testUtils/createTestConn";

faker.seed(Date.now() + 1);
const email = faker.internet.email();
const password = faker.internet.password();

const client = new TestClient(process.env.TEST_HOST as string);

let conn: Connection;
beforeAll(async () => {
  conn = await createTestConn();
});
afterAll(async () => {
  conn.close();
});

const loginExpectError = async (e: string, p: string, errMsg: string) => {
  const response = await client.login(e, p);

  expect(response.data).toEqual({
    login: [
      {
        path: "email",
        message: errMsg
      }
    ]
  });
};

describe("login", () => {
  test("email not found send back error", async () => {
    await loginExpectError(
      faker.internet.email(),
      faker.internet.password(),
      invalidLogin
    );
  });

  test("email not confirmed", async () => {
    await client.register(email, password);

    await loginExpectError(email, password, confirmEmailError);

    await User.update({ email }, { confirmed: true });

    await loginExpectError(email, faker.internet.password(), invalidLogin);

    const response = await client.login(email, password);

    expect(response.data).toEqual({ login: null });
  });
});



================================================
FILE: packages/server/src/modules/user/login/resolvers.ts
================================================
import * as bcrypt from "bcryptjs";

import { ResolverMap } from "../../../types/graphql-utils";
import { User } from "../../../entity/User";
import {
  invalidLogin,
  confirmEmailError,
  forgotPasswordLockedError
} from "./errorMessages";
import { userSessionIdPrefix } from "../../../constants";

const errorResponse = [
  {
    path: "email",
    message: invalidLogin
  }
];

export const resolvers: ResolverMap = {
  Mutation: {
    login: async (
      _,
      { email, password }: GQL.ILoginOnMutationArguments,
      { session, redis, req }
    ) => {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        return { errors: errorResponse };
      }

      if (!user.confirmed) {
        return {
          errors: [
            {
              path: "email",
              message: confirmEmailError
            }
          ]
        };
      }

      if (user.forgotPasswordLocked) {
        return {
          errors: [
            {
              path: "email",
              message: forgotPasswordLockedError
            }
          ]
        };
      }

      const valid = await bcrypt.compare(password, user.password);

      if (!valid) {
        return { errors: errorResponse };
      }

      // login sucessful
      session.userId = user.id;
      if (req.sessionID) {
        await redis.lpush(`${userSessionIdPrefix}${user.id}`, req.sessionID);
      }

      return { sessionId: req.sessionID };
    }
  }
};



================================================
FILE: packages/server/src/modules/user/login/schema.graphql
================================================
type LoginResponse {
  errors: [Error!]
  sessionId: String
}

type Mutation {
  login(email: String!, password: String!): LoginResponse!
}



================================================
FILE: packages/server/src/modules/user/logout/logout.test.ts
================================================
import * as faker from "faker";
import { Connection } from "typeorm";

import { User } from "../../../entity/User";
import { TestClient } from "../../../utils/TestClient";
import { createTestConn } from "../../../testUtils/createTestConn";

let conn: Connection;
faker.seed(Date.now() + 2);
const email = faker.internet.email();
const password = faker.internet.password();

let userId: string;
beforeAll(async () => {
  conn = await createTestConn();
  const user = await User.create({
    email,
    password,
    confirmed: true
  }).save();
  userId = user.id;
});

afterAll(async () => {
  conn.close();
});

describe("logout", () => {
  test("multiple sessions", async () => {
    // computer 1
    const sess1 = new TestClient(process.env.TEST_HOST as string);
    // computer 2
    const sess2 = new TestClient(process.env.TEST_HOST as string);

    await sess1.login(email, password);
    await sess2.login(email, password);
    expect(await sess1.me()).toEqual(await sess2.me());
    await sess1.logout();
    expect(await sess1.me()).toEqual(await sess2.me());
  });

  test("single session", async () => {
    const client = new TestClient(process.env.TEST_HOST as string);

    await client.login(email, password);

    const response = await client.me();

    expect(response.data).toEqual({
      me: {
        id: userId,
        email
      }
    });

    await client.logout();

    const response2 = await client.me();

    expect(response2.data.me).toBeNull();
  });
});



================================================
FILE: packages/server/src/modules/user/logout/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { removeAllUsersSessions } from "../../../utils/removeAllUsersSessions";

export const resolvers: ResolverMap = {
  Mutation: {
    logout: async (_, __, { session, redis, res }) => {
      const { userId } = session;
      if (userId) {
        removeAllUsersSessions(userId, redis);
        session.destroy(err => {
          if (err) {
            console.log(err);
          }
        });
        res.clearCookie("qid");
        return true;
      }

      return false;
    }
  }
};



================================================
FILE: packages/server/src/modules/user/logout/schema.graphql
================================================
type Mutation {
  logout: Boolean
}



================================================
FILE: packages/server/src/modules/user/me/me.test.ts
================================================
import { Connection } from "typeorm";
import * as faker from "faker";

import { User } from "../../../entity/User";
import { TestClient } from "../../../utils/TestClient";
import { createTestConn } from "../../../testUtils/createTestConn";

let userId: string;
let conn: Connection;
faker.seed(Date.now() + 3);
const email = faker.internet.email();
const password = faker.internet.password();

beforeAll(async () => {
  conn = await createTestConn();
  const user = await User.create({
    email,
    password,
    confirmed: true
  }).save();
  userId = user.id;
});

afterAll(async () => {
  conn.close();
});

describe("me", () => {
  test("return null if no cookie", async () => {
    const client = new TestClient(process.env.TEST_HOST as string);
    const response = await client.me();
    expect(response.data.me).toBeNull();
  });

  test("get current user", async () => {
    const client = new TestClient(process.env.TEST_HOST as string);
    await client.login(email, password);
    const response = await client.me();

    expect(response.data).toEqual({
      me: {
        id: userId,
        email
      }
    });
  });
});



================================================
FILE: packages/server/src/modules/user/me/middleware.ts
================================================
import { Resolver } from "../../../types/graphql-utils";

export default async (
  resolver: Resolver,
  parent: any,
  args: any,
  context: any,
  info: any
) => {
  return resolver(parent, args, context, info);
};



================================================
FILE: packages/server/src/modules/user/me/resolvers.ts
================================================
import { ResolverMap } from "../../../types/graphql-utils";
import { User } from "../../../entity/User";
import { createMiddleware } from "../../../utils/createMiddleware";
import middleware from "./middleware";

export const resolvers: ResolverMap = {
  Query: {
    me: createMiddleware(middleware, (_, __, { session }) =>
      User.findOne({ where: { id: session.userId } })
    )
  }
};



================================================
FILE: packages/server/src/modules/user/me/schema.graphql
================================================
type Query {
  me: User
}



================================================
FILE: packages/server/src/modules/user/register/createConfirmEmailLink.test.ts
================================================
import * as Redis from "ioredis";
import fetch from "node-fetch";
import { Connection } from "typeorm";
import * as faker from "faker";

import { createConfirmEmailLink } from "./createConfirmEmailLink";
import { User } from "../../../entity/User";
import { createTestConn } from "../../../testUtils/createTestConn";

let userId = "";
const redis = new Redis();
faker.seed(Date.now() + 4);

let conn: Connection;

beforeAll(async () => {
  conn = await createTestConn();
  const user = await User.create({
    email: faker.internet.email(),
    password: faker.internet.password()
  }).save();
  userId = user.id;
});

afterAll(async () => {
  conn.close();
});

test("Make sure it confirms user and clears key in redis", async () => {
  const url = await createConfirmEmailLink(
    process.env.TEST_HOST as string,
    userId,
    redis
  );

  const response = await fetch(url);
  const text = await response.text();
  expect(text).toEqual("ok");
  const user = await User.findOne({ where: { id: userId } });
  expect((user as User).confirmed).toBeTruthy();
  const chunks = url.split("/");
  const key = chunks[chunks.length - 1];
  const value = await redis.get(key);
  expect(value).toBeNull();
});



================================================
FILE: packages/server/src/modules/user/register/createConfirmEmailLink.ts
================================================
import { v4 } from "uuid";
import { Redis } from "ioredis";
// http://localhost:4000
// https://my-site.com
// => https://my-site.com/confirm/<id>
export const createConfirmEmailLink = async (
  url: string,
  userId: string,
  redis: Redis
) => {
  const id = v4();
  await redis.set(id, userId, "ex", 60 * 60 * 24);
  return `${url}/confirm/${id}`;
};



================================================
FILE: packages/server/src/modules/user/register/errorMessages.ts
================================================
export const duplicateEmail = "already taken";



================================================
FILE: packages/server/src/modules/user/register/register.test.ts
================================================
import { Connection } from "typeorm";
import * as faker from "faker";
import {
  emailNotLongEnough,
  invalidEmail,
  passwordNotLongEnough
} from "@abb/common";

import { User } from "../../../entity/User";
import { duplicateEmail } from "./errorMessages";
import { TestClient } from "../../../utils/TestClient";
import { createTestConn } from "../../../testUtils/createTestConn";

faker.seed(Date.now() + 5);
const email = faker.internet.email();
const password = faker.internet.password();

const client = new TestClient(process.env.TEST_HOST as string);

let conn: Connection;
beforeAll(async () => {
  conn = await createTestConn();
});
afterAll(async () => {
  conn.close();
});

describe("Register user", async () => {
  it("check for duplicate emails", async () => {
    // make sure we can register a user
    const response = await client.register(email, password);
    expect(response.data).toEqual({ register: null });
    const users = await User.find({ where: { email } });
    expect(users).toHaveLength(1);
    const user = users[0];
    expect(user.email).toEqual(email);
    expect(user.password).not.toEqual(password);

    const response2 = await client.register(email, password);
    expect(response2.data.register).toHaveLength(1);
    expect(response2.data.register[0]).toEqual({
      path: "email",
      message: duplicateEmail
    });
  });

  it("check bad email", async () => {
    const response3 = await client.register("b", password);
    expect(response3.data).toEqual({
      register: [
        {
          path: "email",
          message: emailNotLongEnough
        },
        {
          path: "email",
          message: invalidEmail
        }
      ]
    });
  });

  it("check bad password", async () => {
    // catch bad password
    const response4 = await client.register(faker.internet.email(), "ad");
    expect(response4.data).toEqual({
      register: [
        {
          path: "password",
          message: passwordNotLongEnough
        }
      ]
    });
  });

  it("check bad password and bad email", async () => {
    const response5 = await client.register("df", "ad");
    expect(response5.data).toEqual({
      register: [
        {
          path: "email",
          message: emailNotLongEnough
        },
        {
          path: "email",
          message: invalidEmail
        },
        {
          path: "password",
          message: passwordNotLongEnough
        }
      ]
    });
  });
});



================================================
FILE: packages/server/src/modules/user/register/resolvers.ts
================================================
import { validUserSchema } from "@abb/common";

import { ResolverMap } from "../../../types/graphql-utils";
import { User } from "../../../entity/User";
import { formatYupError } from "../../../utils/formatYupError";
import { duplicateEmail } from "./errorMessages";
import { createConfirmEmailLink } from "./createConfirmEmailLink";
import { sendEmail } from "../../../utils/sendEmail";

export const resolvers: ResolverMap = {
  Mutation: {
    register: async (
      _,
      args: GQL.IRegisterOnMutationArguments,
      { redis, url }
    ) => {
      try {
        await validUserSchema.validate(args, { abortEarly: false });
      } catch (err) {
        return formatYupError(err);
      }

      const { email, password } = args;

      const userAlreadyExists = await User.findOne({
        where: { email },
        select: ["id"]
      });

      if (userAlreadyExists) {
        return [
          {
            path: "email",
            message: duplicateEmail
          }
        ];
      }

      const user = User.create({
        email,
        password
      });

      await user.save();

      if (process.env.NODE_ENV !== "test") {
        await sendEmail(
          email,
          await createConfirmEmailLink(url, user.id, redis),
          "confirm email"
        );
      }

      return null;
    }
  }
};



================================================
FILE: packages/server/src/modules/user/register/schema.graphql
================================================
type Mutation {
  register(email: String!, password: String!): [Error!]
}



================================================
FILE: packages/server/src/modules/user/shared/Error.graphql
================================================
type Error {
  path: String!
  message: String!
}



================================================
FILE: packages/server/src/modules/user/shared/User.graphql
================================================
type User {
  id: ID!
  email: String!
}



================================================
FILE: packages/server/src/routes/confirmEmail.test.ts
================================================
import fetch from "node-fetch";

test("sends invalid back if bad id sent", async () => {
  const response = await fetch(`${process.env.TEST_HOST}/confirm/12083`);
  const text = await response.text();
  expect(text).toEqual("invalid");
});



================================================
FILE: packages/server/src/routes/confirmEmail.ts
================================================
import { Request, Response } from "express";
import { User } from "../entity/User";
import { redis } from "../redis";

export const confirmEmail = async (req: Request, res: Response) => {
  const { id } = req.params;
  const userId = await redis.get(id);
  if (userId) {
    await User.update({ id: userId }, { confirmed: true });
    await redis.del(id);
    res.redirect(`${process.env.FRONTEND_HOST}/login`);
  } else {
    res.send("invalid");
  }
};



================================================
FILE: packages/server/src/routes/api/v1/athletes.routes.ts
================================================
import { Router } from "express";
import { AthletesController } from "../../../controllers/athletes.controller";
import { requireAuth } from "../../../middleware/auth.middleware";
import { validate } from "../../../middleware/validation.middleware";
import { athleteSchema, updateAthleteSchema } from "@abb/common";

const router = Router();

// Public routes
router.get("/", AthletesController.findAll);
router.get("/search", AthletesController.search);

// Protected routes (must come before /:id to match first)
router.get("/me/profile", requireAuth, AthletesController.getMyProfile);

router.post(
  "/",
  requireAuth,
  validate(athleteSchema),
  AthletesController.create
);

// Dynamic routes (must come last)
router.get("/:id", AthletesController.findOne);

router.put(
  "/:id",
  requireAuth,
  validate(updateAthleteSchema),
  AthletesController.update
);

router.delete("/:id", requireAuth, AthletesController.delete);

export { router as athletesRoutes };



================================================
FILE: packages/server/src/routes/api/v1/auth.routes.ts
================================================
import { Router } from "express";
import { AuthController } from "../../../controllers/auth.controller";
import { validate } from "../../../middleware/validation.middleware";
import { validUserSchema, loginSchema } from "@abb/common";

const router = Router();

// Register
router.post(
  "/register",
  validate(validUserSchema),
  AuthController.register
);

// Login
router.post("/login", validate(loginSchema), AuthController.login);

// Logout
router.post("/logout", AuthController.logout);

// Get current user
router.get("/me", AuthController.me);

// Forgot password
router.post("/forgot-password", AuthController.forgotPassword);

// Reset password
router.post("/reset-password", AuthController.resetPassword);

export { router as authRoutes };



================================================
FILE: packages/server/src/routes/api/v1/index.ts
================================================
import { Router } from "express";
import { authRoutes } from "./auth.routes";
import { athletesRoutes } from "./athletes.routes";
import { ratingsRoutes } from "./ratings.routes";

const router = Router();

// Mount routes
router.use("/auth", authRoutes);
router.use("/athletes", athletesRoutes);
router.use("/ratings", ratingsRoutes);

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

export { router as apiRouter };



================================================
FILE: packages/server/src/routes/api/v1/ratings.routes.ts
================================================
import { Router } from "express";
import { RatingsController } from "../../../controllers/ratings.controller";
import { requireAuth } from "../../../middleware/auth.middleware";
import { requireRole } from "../../../middleware/role.middleware";
import { validate } from "../../../middleware/validation.middleware";
import { updateRatingSchema } from "@abb/common";
import { UserRole } from "../../../entity/User";

const router = Router();

// Recalculate rating (admin only) - must come before dynamic routes
router.post(
  "/calculate/:athleteId",
  requireAuth,
  requireRole(UserRole.ADMIN),
  RatingsController.recalculateRating
);

// Get rating breakdown (public if profile is public) - specific path before dynamic
router.get("/:athleteId/breakdown", RatingsController.getRatingBreakdown);

// Update rating components (owner or admin) - dynamic route last
router.put(
  "/:athleteId",
  requireAuth,
  validate(updateRatingSchema),
  RatingsController.updateRating
);

export { router as ratingsRoutes };



================================================
FILE: packages/server/src/scripts/createTypes.ts
================================================
import { generateNamespace } from "@gql2ts/from-schema";
import * as fs from "fs";
import * as path from "path";

import { genSchema } from "../utils/genSchema";

const typescriptTypes = generateNamespace("GQL", genSchema());

fs.writeFile(
  path.join(__dirname, "../types/schema.d.ts"),
  typescriptTypes,
  err => {
    console.log(err);
  }
);



================================================
FILE: packages/server/src/services/rating.service.ts
================================================
import { Athlete } from "../entity/Athlete";

interface RatingWeights {
  performance: number; // 40%
  physical: number; // 20%
  academic: number; // 15%
  social: number; // 15%
  evaluation: number; // 10%
}

interface RatingScores {
  performanceScore: number;
  physicalScore: number;
  academicScore: number;
  socialScore: number;
  evaluationScore: number;
}

export interface RatingBreakdown {
  compositeScore: number;
  starRating: number;
  components: {
    performance: { score: number; weight: number; contribution: number };
    physical: { score: number; weight: number; contribution: number };
    academic: { score: number; weight: number; contribution: number };
    social: { score: number; weight: number; contribution: number };
    evaluation: { score: number; weight: number; contribution: number };
  };
  tier: string;
}

export class RatingService {
  private weights: RatingWeights = {
    performance: 0.4, // 40%
    physical: 0.2, // 20%
    academic: 0.15, // 15%
    social: 0.15, // 15%
    evaluation: 0.1, // 10%
  };

  /**
   * Clamp a value between 0 and 100
   */
  private clamp(value: number): number {
    return Math.max(0, Math.min(100, value));
  }

  /**
   * Calculate composite score (0-100) from weighted components
   */
  calculateCompositeScore(scores: RatingScores): number {
    // Clamp all scores to 0-100 range
    const performance = this.clamp(scores.performanceScore);
    const physical = this.clamp(scores.physicalScore);
    const academic = this.clamp(scores.academicScore);
    const social = this.clamp(scores.socialScore);
    const evaluation = this.clamp(scores.evaluationScore);

    const composite =
      performance * this.weights.performance +
      physical * this.weights.physical +
      academic * this.weights.academic +
      social * this.weights.social +
      evaluation * this.weights.evaluation;

    return Math.round(composite * 100) / 100;
  }

  /**
   * Convert composite score (0-100) to star rating (1-5)
   */
  calculateStarRating(compositeScore: number): number {
    if (compositeScore >= 90) return 5.0;
    if (compositeScore >= 80) return 4.5;
    if (compositeScore >= 70) return 4.0;
    if (compositeScore >= 60) return 3.5;
    if (compositeScore >= 50) return 3.0;
    if (compositeScore >= 40) return 2.5;
    if (compositeScore >= 30) return 2.0;
    if (compositeScore >= 20) return 1.5;
    return 1.0;
  }

  /**
   * Get tier label based on star rating
   */
  getTierLabel(starRating: number): string {
    if (starRating === 5.0) return "Elite NIL Prospect";
    if (starRating === 4.5) return "Power 5 Ready";
    if (starRating === 4.0) return "D1 Potential";
    if (starRating === 3.5) return "High D1/Mid-Major";
    if (starRating === 3.0) return "Solid College Athlete";
    if (starRating === 2.5) return "D2/D3 Prospect";
    if (starRating === 2.0) return "Developmental";
    if (starRating === 1.5) return "Emerging Talent";
    return "Early Stage";
  }

  /**
   * Get detailed rating breakdown for an athlete
   */
  getRatingBreakdown(scores: RatingScores): RatingBreakdown {
    const clampedScores = {
      performanceScore: this.clamp(scores.performanceScore),
      physicalScore: this.clamp(scores.physicalScore),
      academicScore: this.clamp(scores.academicScore),
      socialScore: this.clamp(scores.socialScore),
      evaluationScore: this.clamp(scores.evaluationScore),
    };

    const compositeScore = this.calculateCompositeScore(clampedScores);
    const starRating = this.calculateStarRating(compositeScore);

    return {
      compositeScore,
      starRating,
      components: {
        performance: {
          score: clampedScores.performanceScore,
          weight: this.weights.performance * 100,
          contribution:
            clampedScores.performanceScore * this.weights.performance,
        },
        physical: {
          score: clampedScores.physicalScore,
          weight: this.weights.physical * 100,
          contribution: clampedScores.physicalScore * this.weights.physical,
        },
        academic: {
          score: clampedScores.academicScore,
          weight: this.weights.academic * 100,
          contribution: clampedScores.academicScore * this.weights.academic,
        },
        social: {
          score: clampedScores.socialScore,
          weight: this.weights.social * 100,
          contribution: clampedScores.socialScore * this.weights.social,
        },
        evaluation: {
          score: clampedScores.evaluationScore,
          weight: this.weights.evaluation * 100,
          contribution: clampedScores.evaluationScore * this.weights.evaluation,
        },
      },
      tier: this.getTierLabel(starRating),
    };
  }

  /**
   * Update athlete's star rating based on component scores
   */
  async updateAthleteRating(athleteId: string): Promise<Athlete> {
    const athlete = await Athlete.findOne({ where: { id: athleteId } });
    if (!athlete) {
      throw new Error("Athlete not found");
    }

    const compositeScore = this.calculateCompositeScore({
      performanceScore: athlete.performanceScore,
      physicalScore: athlete.physicalScore,
      academicScore: athlete.academicScore,
      socialScore: athlete.socialScore,
      evaluationScore: athlete.evaluationScore,
    });

    athlete.starRating = this.calculateStarRating(compositeScore);
    await athlete.save();

    return athlete;
  }
}

// Export singleton instance
export const ratingService = new RatingService();



================================================
FILE: packages/server/src/testUtils/callSetup.js
================================================
require("ts-node/register");

// If you want to reference other typescript modules, do it via require:
const { setup } = require("./setup");

module.exports = async function() {
  // Call your initialization methods here.
  if (!process.env.TEST_HOST) {
    await setup();
  }
  return null;
};



================================================
FILE: packages/server/src/testUtils/createTestConn.ts
================================================
import { getConnectionOptions, createConnection } from "typeorm";

export const createTestConn = async (resetDB: boolean = false) => {
  const connectionOptions = await getConnectionOptions(process.env.NODE_ENV);
  return createConnection({
    ...connectionOptions,
    name: "default",
    synchronize: resetDB,
    dropSchema: resetDB
  });
};



================================================
FILE: packages/server/src/testUtils/setup.ts
================================================
import { startServer } from "../startServer";
import { AddressInfo } from "net";

export const setup = async () => {
  const app = await startServer();
  const { port } = app.address() as AddressInfo;
  process.env.TEST_HOST = `http://127.0.0.1:${port}`;
};



================================================
FILE: packages/server/src/types/graphql-utils.ts
================================================
import { Redis } from "ioredis";
import * as express from "express";

import { userLoader } from "../loaders/UserLoader";
import { PubSub } from "graphql-yoga";

export interface Session extends Express.Session {
  userId?: string;
}

export interface Context {
  redis: Redis;
  url: string;
  session: Session;
  req: Express.Request;
  res: express.Response;
  userLoader: ReturnType<typeof userLoader>;
  pubsub: PubSub;
}

export type Resolver = (
  parent: any,
  args: any,
  context: Context,
  info: any
) => any;

export type GraphQLMiddlewareFunc = (
  resolver: Resolver,
  parent: any,
  args: any,
  context: Context,
  info: any
) => any;

export interface ResolverMap {
  [key: string]: {
    [key: string]: Resolver | { [key: string]: Resolver };
  };
}



================================================
FILE: packages/server/src/types/merge-graphql-schemas.d.ts
================================================
declare module "merge-graphql-schemas";



================================================
FILE: packages/server/src/types/rate-limit-redis.d.ts
================================================
declare module "rate-limit-redis";



================================================
FILE: packages/server/src/types/schema.d.ts
================================================
// tslint:disable
// graphql typescript definitions

declare namespace GQL {
interface IGraphQLResponseRoot {
data?: IQuery | IMutation;
errors?: Array<IGraphQLResponseError>;
}

interface IGraphQLResponseError {
/** Required for all errors */
message: string;
locations?: Array<IGraphQLResponseErrorLocation>;
/** 7.2.2 says 'GraphQL servers may provide additional entries to error' */
[propName: string]: any;
}

interface IGraphQLResponseErrorLocation {
line: number;
column: number;
}

interface IQuery {
__typename: "Query";
dummy2: string | null;
bye2: string | null;
dummy: string | null;
me: IUser | null;
bye: string | null;
hello: string;
}

interface IHelloOnQueryArguments {
name?: string | null;
}

interface IUser {
__typename: "User";
id: string;
email: string;
}

interface IMutation {
__typename: "Mutation";
sendForgotPasswordEmail: boolean | null;
forgotPasswordChange: Array<IError>;
login: Array<IError>;
logout: boolean | null;
register: Array<IError>;
}

interface ISendForgotPasswordEmailOnMutationArguments {
email: string;
}

interface IForgotPasswordChangeOnMutationArguments {
newPassword: string;
key: string;
}

interface ILoginOnMutationArguments {
email: string;
password: string;
}

interface IRegisterOnMutationArguments {
email: string;
password: string;
}

interface IError {
__typename: "Error";
path: string;
message: string;
}
}

// tslint:enable



================================================
FILE: packages/server/src/utils/createForgotPasswordLink.ts
================================================
import { v4 } from "uuid";
import { Redis } from "ioredis";
import { forgotPasswordPrefix } from "../constants";

export const createForgotPasswordLink = async (
  url: string,
  userId: string,
  redis: Redis
) => {
  const id = v4();
  await redis.set(`${forgotPasswordPrefix}${id}`, userId, "ex", 60 * 20);
  return `${url}/change-password/${id}`;
};



================================================
FILE: packages/server/src/utils/createMiddleware.ts
================================================
import { Resolver, GraphQLMiddlewareFunc } from "../types/graphql-utils";

export const createMiddleware = (
  middlewareFunc: GraphQLMiddlewareFunc,
  resolverFunc: Resolver
) => (parent: any, args: any, context: any, info: any) =>
  middlewareFunc(resolverFunc, parent, args, context, info);



================================================
FILE: packages/server/src/utils/createTypeormConn.ts
================================================
import { getConnectionOptions, createConnection } from "typeorm";
import { User } from "../entity/User";
import { Listing } from "../entity/Listing";
import { Message } from "../entity/Message";

export const createTypeormConn = async () => {
  const connectionOptions = await getConnectionOptions(process.env.NODE_ENV);
  return process.env.NODE_ENV === "production"
    ? createConnection({
        ...connectionOptions,
        url: process.env.DATABASE_URL,
        entities: [User, Listing, Message],
        name: "default"
      } as any)
    : createConnection({ ...connectionOptions, name: "default" });
};



================================================
FILE: packages/server/src/utils/forgotPasswordLockAccount.ts
================================================
import { Redis } from "ioredis";
import { removeAllUsersSessions } from "./removeAllUsersSessions";
import { User } from "../entity/User";

export const forgotPasswordLockAccount = async (
  userId: string,
  redis: Redis
) => {
  // can't login
  await User.update({ id: userId }, { forgotPasswordLocked: true });
  // remove all sessions
  await removeAllUsersSessions(userId, redis);
};



================================================
FILE: packages/server/src/utils/formatYupError.ts
================================================
import { ValidationError } from "yup";

export const formatYupError = (err: ValidationError) => {
  const errors: Array<{ path: string; message: string }> = [];
  err.inner.forEach(e => {
    errors.push({
      path: e.path,
      message: e.message
    });
  });

  return errors;
};



================================================
FILE: packages/server/src/utils/genSchema.ts
================================================
import { mergeTypes, mergeResolvers } from "merge-graphql-schemas";
import * as path from "path";
import * as fs from "fs";
import { makeExecutableSchema } from "graphql-tools";
import * as glob from "glob";

export const genSchema = () => {
  const pathToModules = path.join(__dirname, "../modules");
  const graphqlTypes = glob
    .sync(`${pathToModules}/**/*.graphql`)
    .map(x => fs.readFileSync(x, { encoding: "utf8" }));

  const resolvers = glob
    .sync(`${pathToModules}/**/resolvers.?s`)
    .map(resolver => require(resolver).resolvers);

  return makeExecutableSchema({
    typeDefs: mergeTypes(graphqlTypes),
    resolvers: mergeResolvers(resolvers)
  });
};



================================================
FILE: packages/server/src/utils/removeAllUsersSessions.ts
================================================
import { Redis } from "ioredis";
import { userSessionIdPrefix, redisSessionPrefix } from "../constants";

export const removeAllUsersSessions = async (userId: string, redis: Redis) => {
  const sessionIds = await redis.lrange(
    `${userSessionIdPrefix}${userId}`,
    0,
    -1
  );

  const promises = [];
  // tslint:disable-next-line:prefer-for-of
  for (let i = 0; i < sessionIds.length; i += 1) {
    promises.push(redis.del(`${redisSessionPrefix}${sessionIds[i]}`));
  }
  await Promise.all(promises);
};



================================================
FILE: packages/server/src/utils/sendEmail.ts
================================================
import * as nodemailer from "nodemailer";

export const sendEmail = async (
  recipient: string,
  url: string,
  linkText: string
) => {
  nodemailer.createTestAccount((err1, account) => {
    if (err1) {
      console.log(err1);
    }
    const transporter = nodemailer.createTransport({
      host: account.smtp.host,
      port: account.smtp.port,
      secure: account.smtp.secure,
      auth: {
        user: account.user,
        pass: account.pass
      }
    });

    const message = {
      from: "Sender Name <sender@example.com>",
      to: `Recipient <${recipient}>`,
      subject: "Nodemailer is unicode friendly ✔",
      text: "Hello to myself!",
      html: `<html>
        <body>
        <p>Testing SparkPost - the world's most awesomest email service!</p>
        <a href="${url}">${linkText}</a>
        </body>
        </html>`
    };

    transporter.sendMail(message, (err, info) => {
      if (err) {
        console.log("Error occurred. " + err.message);
      }

      console.log("Message sent: %s", info.messageId);
      // Preview only available when sending through an Ethereal account
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    });
  });
};



================================================
FILE: packages/server/src/utils/TestClient.ts
================================================
import * as rp from "request-promise";

export class TestClient {
  url: string;
  options: {
    jar: any;
    withCredentials: boolean;
    json: boolean;
  };
  constructor(url: string) {
    this.url = url;
    this.options = {
      withCredentials: true,
      jar: rp.jar(),
      json: true
    };
  }

  async register(email: string, password: string) {
    return rp.post(this.url, {
      ...this.options,
      body: {
        query: `
          mutation {
            register(email: "${email}", password: "${password}") {
              path
              message
            }
          }
        `
      }
    });
  }

  async logout() {
    return rp.post(this.url, {
      ...this.options,
      body: {
        query: `
        mutation {
          logout
        }
        `
      }
    });
  }

  async forgotPasswordChange(newPassword: string, key: string) {
    return rp.post(this.url, {
      ...this.options,
      body: {
        query: `
          mutation {
            forgotPasswordChange(newPassword: "${newPassword}", key: "${key}") {
              path
              message
            }
          }
        `
      }
    });
  }

  async me() {
    return rp.post(this.url, {
      ...this.options,
      body: {
        query: `
          {
            me {
              id
              email
            }
          }
        `
      }
    });
  }

  async login(email: string, password: string) {
    return rp.post(this.url, {
      ...this.options,
      body: {
        query: `
        mutation {
          login(email: "${email}", password: "${password}") {
            path
            message
          }
        }
        `
      }
    });
  }
}



================================================
FILE: packages/web/images.d.ts
================================================
declare module '*.svg'
declare module '*.png'
declare module '*.jpg'



================================================
FILE: packages/web/package.json
================================================
{
  "name": "@abb/web",
  "version": "0.1.0",
  "private": true,
  "devDependencies": {
    "@testing-library/jest-dom": "^5.16.5",
    "@testing-library/react": "^13.4.0",
    "@testing-library/user-event": "^14.4.3",
    "@types/jest": "^23.0.2",
    "@types/node": "^10.3.2",
    "@types/react": "^16.3.17",
    "@types/react-dom": "^16.0.6",
    "@types/react-dropzone": "^4.2.0",
    "@types/react-geosuggest": "^2.7.7",
    "@types/react-router-dom": "^4.2.7",
    "@types/yup": "^0.24.6",
    "react-scripts-ts": "2.16.0",
    "typescript": "^3.0.3"
  },
  "dependencies": {
    "@abb/common": "1.0.0",
    "@abb/controller": "1.0.0",
    "antd": "^3.6.2",
    "axios": "^0.27.2",
    "formik": "^1.0.1",
    "react": "^16.4.0",
    "react-dom": "^16.4.0",
    "react-dropzone": "^4.2.13",
    "react-geosuggest": "^2.8.0",
    "react-google-maps": "^9.4.5",
    "react-router-dom": "^4.3.1",
    "yup": "^0.25.1"
  },
  "scripts": {
    "start": "react-scripts-ts start",
    "build": "react-scripts-ts build",
    "test": "react-scripts-ts test --env=jsdom",
    "eject": "react-scripts-ts eject"
  }
}



================================================
FILE: packages/web/tsconfig.json
================================================
{
  "compilerOptions": {
    "baseUrl": ".",
    "outDir": "build/dist",
    "module": "esnext",
    "target": "es5",
    "lib": ["es6", "dom", "esnext.asynciterable"],
    "sourceMap": true,
    "allowJs": true,
    "jsx": "react",
    "moduleResolution": "node",
    "rootDir": "src",
    "forceConsistentCasingInFileNames": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "suppressImplicitAnyIndexErrors": true,
    "noUnusedLocals": true,
    "skipLibCheck": true
  },
  "exclude": [
    "node_modules",
    "build",
    "scripts",
    "acceptance-tests",
    "webpack",
    "jest",
    "src/setupTests.ts"
  ]
}



================================================
FILE: packages/web/tsconfig.prod.json
================================================
{
  "extends": "./tsconfig.json"
}


================================================
FILE: packages/web/tsconfig.test.json
================================================
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "module": "commonjs"
  }
}


================================================
FILE: packages/web/tslint.json
================================================
{
  "extends": ["tslint-react", "../../tslint.json"],
  "linterOptions": {
    "exclude": ["config/**/*.js", "node_modules/**/*.ts"]
  }
}



================================================
FILE: packages/web/.env.development
================================================
REACT_APP_SERVER_URL=http://localhost:4000
REACT_APP_SERVER_WS_URL=ws://localhost:4000


================================================
FILE: packages/web/.env.production
================================================
REACT_APP_SERVER_URL=
REACT_APP_SERVER_WS_URL=


================================================
FILE: packages/web/public/_redirects
================================================
/* /index.html 200


================================================
FILE: packages/web/public/index.html
================================================
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
  <meta name="theme-color" content="#000000">
  <!--
      manifest.json provides metadata used when your web app is added to the
      homescreen on Android. See https://developers.google.com/web/fundamentals/engage-and-retain/web-app-manifest/
    -->
  <link rel="manifest" href="%PUBLIC_URL%/manifest.json">
  <link rel="shortcut icon" href="%PUBLIC_URL%/favicon.ico">
  <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY_HERE&libraries=geometry,drawing,places"></script>
  <!--
      Notice the use of %PUBLIC_URL% in the tags above.
      It will be replaced with the URL of the `public` folder during the build.
      Only files inside the `public` folder can be referenced from the HTML.

      Unlike "/favicon.ico" or "favicon.ico", "%PUBLIC_URL%/favicon.ico" will
      work correctly both with client-side routing and a non-root public URL.
      Learn how to configure a non-root public URL by running `npm run build`.
    -->
  <title>React App</title>
</head>

<body>
  <noscript>
    You need to enable JavaScript to run this app.
  </noscript>
  <div id="root"></div>
  <!--
      This HTML file is a template.
      If you open it directly in the browser, you will see an empty page.

      You can add webfonts, meta tags, or analytics to this file.
      The build step will place the bundled scripts into the <body> tag.

      To begin the development, run `npm start` or `yarn start`.
      To create a production bundle, use `npm run build` or `yarn build`.
    -->
</body>

</html>


================================================
FILE: packages/web/public/manifest.json
================================================
{
  "short_name": "React App",
  "name": "Create React App Sample",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    }
  ],
  "start_url": "./index.html",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff"
}



================================================
FILE: packages/web/src/apollo.ts
================================================
import { ApolloClient } from "apollo-client";
import { InMemoryCache } from "apollo-cache-inmemory";
import { createUploadLink } from "apollo-upload-client";
import { split } from "apollo-link";
import { WebSocketLink } from "apollo-link-ws";
import { getMainDefinition } from "apollo-utilities";

const httpLink = createUploadLink({
  uri: process.env.REACT_APP_SERVER_URL,
  credentials: "include"
});

// Create a WebSocket link:
const wsLink = new WebSocketLink({
  uri: process.env.REACT_APP_SERVER_WS_URL as string,
  options: {
    reconnect: true
  }
});

// using the ability to split links, you can send data to each link
// depending on what kind of operation is being sent
const link = split(
  // split based on operation type
  ({ query }) => {
    const { kind, operation } = getMainDefinition(query) as any;
    return kind === "OperationDefinition" && operation === "subscription";
  },
  wsLink,
  httpLink
);

export const client = new ApolloClient({
  link,
  cache: new InMemoryCache()
});



================================================
FILE: packages/web/src/index.css
================================================
@import "~antd/dist/antd.css";



================================================
FILE: packages/web/src/index.tsx
================================================
import * as React from "react";
import * as ReactDOM from "react-dom";
import { ApolloProvider } from "react-apollo";

import registerServiceWorker from "./registerServiceWorker";
import { client } from "./apollo";
import { Routes } from "./routes";
import "./index.css";

ReactDOM.render(
  <ApolloProvider client={client}>
    <Routes />
  </ApolloProvider>,
  document.getElementById("root") as HTMLElement
);
registerServiceWorker();



================================================
FILE: packages/web/src/registerServiceWorker.ts
================================================
// tslint:disable:no-console
// In production, we register a service worker to serve assets from local cache.

// This lets the app load faster on subsequent visits in production, and gives
// it offline capabilities. However, it also means that developers (and users)
// will only see deployed updates on the 'N+1' visit to a page, since previously
// cached resources are updated in the background.

// To learn more about the benefits of this model, read https://goo.gl/KwvDNy.
// This link also includes instructions on opting out of this behavior.

const isLocalhost = Boolean(
  window.location.hostname === 'localhost' ||
    // [::1] is the IPv6 localhost address.
    window.location.hostname === '[::1]' ||
    // 127.0.0.1/8 is considered localhost for IPv4.
    window.location.hostname.match(
      /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
    )
);

export default function register() {
  if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
    // The URL constructor is available in all browsers that support SW.
    const publicUrl = new URL(
      process.env.PUBLIC_URL!,
      window.location.toString()
    );
    if (publicUrl.origin !== window.location.origin) {
      // Our service worker won't work if PUBLIC_URL is on a different origin
      // from what our page is served on. This might happen if a CDN is used to
      // serve assets; see https://github.com/facebookincubator/create-react-app/issues/2374
      return;
    }

    window.addEventListener('load', () => {
      const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;

      if (isLocalhost) {
        // This is running on localhost. Lets check if a service worker still exists or not.
        checkValidServiceWorker(swUrl);

        // Add some additional logging to localhost, pointing developers to the
        // service worker/PWA documentation.
        navigator.serviceWorker.ready.then(() => {
          console.log(
            'This web app is being served cache-first by a service ' +
              'worker. To learn more, visit https://goo.gl/SC7cgQ'
          );
        });
      } else {
        // Is not local host. Just register service worker
        registerValidSW(swUrl);
      }
    });
  }
}

function registerValidSW(swUrl: string) {
  navigator.serviceWorker
    .register(swUrl)
    .then(registration => {
      registration.onupdatefound = () => {
        const installingWorker = registration.installing;
        if (installingWorker) {
          installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed') {
              if (navigator.serviceWorker.controller) {
                // At this point, the old content will have been purged and
                // the fresh content will have been added to the cache.
                // It's the perfect time to display a 'New content is
                // available; please refresh.' message in your web app.
                console.log('New content is available; please refresh.');
              } else {
                // At this point, everything has been precached.
                // It's the perfect time to display a
                // 'Content is cached for offline use.' message.
                console.log('Content is cached for offline use.');
              }
            }
          };
        }
      };
    })
    .catch(error => {
      console.error('Error during service worker registration:', error);
    });
}

function checkValidServiceWorker(swUrl: string) {
  // Check if the service worker can be found. If it can't reload the page.
  fetch(swUrl)
    .then(response => {
      // Ensure service worker exists, and that we really are getting a JS file.
      if (
        response.status === 404 ||
        response.headers.get('content-type')!.indexOf('javascript') === -1
      ) {
        // No service worker found. Probably a different app. Reload the page.
        navigator.serviceWorker.ready.then(registration => {
          registration.unregister().then(() => {
            window.location.reload();
          });
        });
      } else {
        // Service worker found. Proceed as normal.
        registerValidSW(swUrl);
      }
    })
    .catch(() => {
      console.log(
        'No internet connection found. App is running in offline mode.'
      );
    });
}

export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(registration => {
      registration.unregister();
    });
  }
}



================================================
FILE: packages/web/src/tsconfig.json
================================================
{
  "extends": "../tsconfig.json",
  "compilerOptions": {
    "baseUrl": "../..",
    "paths": {
      "@abb/*": ["./*/src"]
    }
  }
}



================================================
FILE: packages/web/src/modules/athlete/directory/AthleteDirectory.tsx
================================================
import * as React from "react";
import { Card, Row, Col, Select, Input, Slider, Spin, Empty } from "antd";
import { SearchAthletesController } from "@abb/controller";
import { Link } from "react-router-dom";

const { Option } = Select;
const { Search } = Input;

interface State {
  sport: string;
  minStars: number;
  maxStars: number;
  searchQuery: string;
  location: string;
}

export class AthleteDirectory extends React.Component<{}, State> {
  state: State = {
    sport: "",
    minStars: 0,
    maxStars: 5,
    searchQuery: "",
    location: "",
  };

  renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div style={{ color: "#fadb14", fontSize: "18px" }}>
        {"★".repeat(fullStars)}
        {hasHalfStar && "½"}
        {"☆".repeat(emptyStars)}
        <span style={{ marginLeft: "8px", color: "#666", fontSize: "14px" }}>
          {rating.toFixed(1)}
        </span>
      </div>
    );
  };

  renderAthleteCard = (athlete: any) => {
    return (
      <Col key={athlete.id} xs={24} sm={12} md={8} lg={6}>
        <Link to={`/athletes/${athlete.id}`}>
          <Card
            hoverable
            cover={
              athlete.profilePictureUrl ? (
                <img
                  alt={`${athlete.firstName} ${athlete.lastName}`}
                  src={athlete.profilePictureUrl}
                  style={{ height: 200, objectFit: "cover" }}
                />
              ) : (
                <div
                  style={{
                    height: 200,
                    background: "#f0f0f0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 48,
                    color: "#999",
                  }}
                >
                  {athlete.firstName[0]}
                  {athlete.lastName[0]}
                </div>
              )
            }
          >
            <Card.Meta
              title={`${athlete.firstName} ${athlete.lastName}`}
              description={
                <div>
                  <div style={{ marginBottom: 8 }}>
                    <strong>{athlete.primarySport}</strong>
                    {athlete.positions && athlete.positions.length > 0 && (
                      <span style={{ color: "#666", marginLeft: 8 }}>
                        {athlete.positions.join(", ")}
                      </span>
                    )}
                  </div>
                  {this.renderStars(athlete.starRating)}
                  {athlete.graduationYear && (
                    <div style={{ marginTop: 8, color: "#999" }}>
                      Class of {athlete.graduationYear}
                    </div>
                  )}
                  {athlete.hometown && (
                    <div style={{ color: "#999" }}>{athlete.hometown}</div>
                  )}
                </div>
              }
            />
          </Card>
        </Link>
      </Col>
    );
  };

  render() {
    const { sport, minStars, maxStars, searchQuery, location } = this.state;

    const filters: any = {};
    if (sport) filters.sport = sport;
    if (minStars > 0 || maxStars < 5) {
      filters.minStars = minStars;
      filters.maxStars = maxStars;
    }
    if (searchQuery) filters.q = searchQuery;
    if (location) filters.location = location;

    return (
      <div style={{ padding: "24px" }}>
        <h1 style={{ marginBottom: 24 }}>Athlete Directory</h1>

        {/* Filters */}
        <Card style={{ marginBottom: 24 }}>
          <Row gutter={16}>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: 8 }}>Search by Name:</div>
              <Search
                placeholder="Search athletes..."
                onSearch={(value) => this.setState({ searchQuery: value })}
                allowClear
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: 8 }}>Sport:</div>
              <Select
                style={{ width: "100%" }}
                placeholder="Select sport"
                allowClear
                onChange={(value) => this.setState({ sport: value || "" })}
              >
                <Option value="Football">Football</Option>
                <Option value="Basketball">Basketball</Option>
                <Option value="Baseball">Baseball</Option>
                <Option value="Soccer">Soccer</Option>
                <Option value="Track & Field">Track & Field</Option>
                <Option value="Swimming">Swimming</Option>
                <Option value="Volleyball">Volleyball</Option>
              </Select>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: 8 }}>Location:</div>
              <Input
                placeholder="City or State"
                value={location}
                onChange={(e) => this.setState({ location: e.target.value })}
                allowClear
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ marginBottom: 8 }}>
                Star Rating: {minStars} - {maxStars} ★
              </div>
              <Slider
                range
                min={0}
                max={5}
                step={0.5}
                value={[minStars, maxStars]}
                onChange={(value: number[]) =>
                  this.setState({ minStars: value[0], maxStars: value[1] })
                }
              />
            </Col>
          </Row>
        </Card>

        {/* Athletes Grid */}
        <SearchAthletesController filters={filters}>
          {({ loading, athletes, total, error }) => {
            if (loading) {
              return (
                <div style={{ textAlign: "center", padding: "40px" }}>
                  <Spin size="large" />
                </div>
              );
            }

            if (error) {
              return (
                <Card>
                  <div style={{ color: "red" }}>Error: {error}</div>
                </Card>
              );
            }

            if (athletes.length === 0) {
              return (
                <Card>
                  <Empty description="No athletes found matching your criteria" />
                </Card>
              );
            }

            return (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <strong>{total}</strong> athletes found
                </div>
                <Row gutter={[16, 16]}>{athletes.map(this.renderAthleteCard)}</Row>
              </div>
            );
          }}
        </SearchAthletesController>
      </div>
    );
  }
}



================================================
FILE: packages/web/src/modules/athlete/profile/AthleteProfile.tsx
================================================
import * as React from "react";
import { Card, Row, Col, Tag, Spin, Divider, Progress } from "antd";
import { ViewAthleteController, GetRatingBreakdownController } from "@abb/controller";
import { RouteComponentProps } from "react-router-dom";

interface MatchParams {
  id: string;
}

export class AthleteProfile extends React.Component<RouteComponentProps<MatchParams>> {
  renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div style={{ color: "#fadb14", fontSize: "32px" }}>
        {"★".repeat(fullStars)}
        {hasHalfStar && "½"}
        {"☆".repeat(emptyStars)}
        <span style={{ marginLeft: "12px", fontSize: "24px", color: "#333" }}>
          {rating.toFixed(1)} Stars
        </span>
      </div>
    );
  };

  renderRatingBreakdown = (breakdown: any) => {
    const components = [
      { key: "performance", label: "Performance", color: "#52c41a" },
      { key: "physical", label: "Physical", color: "#1890ff" },
      { key: "academic", label: "Academic", color: "#722ed1" },
      { key: "social", label: "Social", color: "#fa8c16" },
      { key: "evaluation", label: "Evaluation", color: "#eb2f96" },
    ];

    return (
      <Card title="Rating Breakdown" style={{ marginTop: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <strong>Overall Score:</strong> {breakdown.compositeScore.toFixed(2)} / 100
        </div>
        <div style={{ marginBottom: 16 }}>
          <strong>Tier:</strong> <Tag color="blue">{breakdown.tier}</Tag>
        </div>
        <Divider />
        {components.map((comp) => {
          const data = breakdown.components[comp.key];
          return (
            <div key={comp.key} style={{ marginBottom: 16 }}>
              <Row justify="space-between" style={{ marginBottom: 4 }}>
                <Col>
                  <strong>{comp.label}</strong> ({data.weight}% weight)
                </Col>
                <Col>{data.score.toFixed(0)} / 100</Col>
              </Row>
              <Progress
                percent={data.score}
                strokeColor={comp.color}
                showInfo={false}
              />
              <div style={{ fontSize: 12, color: "#999", marginTop: 4 }}>
                Contributes {data.contribution.toFixed(2)} points to overall score
              </div>
            </div>
          );
        })}
      </Card>
    );
  };

  render() {
    const { id } = this.props.match.params;

    return (
      <ViewAthleteController athleteId={id}>
        {({ loading, athlete, error }) => {
          if (loading) {
            return (
              <div style={{ textAlign: "center", padding: "80px" }}>
                <Spin size="large" />
              </div>
            );
          }

          if (error) {
            return (
              <Card>
                <div style={{ color: "red", textAlign: "center", padding: "40px" }}>
                  Error: {error}
                </div>
              </Card>
            );
          }

          if (!athlete) {
            return (
              <Card>
                <div style={{ textAlign: "center", padding: "40px" }}>
                  Athlete not found
                </div>
              </Card>
            );
          }

          return (
            <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
              <Card>
                <Row gutter={24}>
                  <Col xs={24} md={8}>
                    {athlete.profilePictureUrl ? (
                      <img
                        src={athlete.profilePictureUrl}
                        alt={`${athlete.firstName} ${athlete.lastName}`}
                        style={{
                          width: "100%",
                          borderRadius: "8px",
                          marginBottom: "16px",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "300px",
                          background: "#f0f0f0",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "80px",
                          color: "#999",
                          marginBottom: "16px",
                        }}
                      >
                        {athlete.firstName[0]}
                        {athlete.lastName[0]}
                      </div>
                    )}

                    {this.renderStars(athlete.starRating)}
                  </Col>

                  <Col xs={24} md={16}>
                    <h1>
                      {athlete.firstName} {athlete.lastName}
                    </h1>

                    <div style={{ fontSize: "18px", marginBottom: "16px" }}>
                      <Tag color="blue" style={{ fontSize: "16px" }}>
                        {athlete.primarySport}
                      </Tag>
                      {athlete.positions &&
                        athlete.positions.map((pos: string) => (
                          <Tag key={pos}>{pos}</Tag>
                        ))}
                    </div>

                    {athlete.bio && (
                      <div style={{ marginBottom: "16px" }}>
                        <p>{athlete.bio}</p>
                      </div>
                    )}

                    <Row gutter={16}>
                      {athlete.graduationYear && (
                        <Col span={12}>
                          <strong>Class:</strong> {athlete.graduationYear}
                        </Col>
                      )}
                      {athlete.heightFeet && (
                        <Col span={12}>
                          <strong>Height:</strong> {athlete.heightFeet}
                        </Col>
                      )}
                      {athlete.weight && (
                        <Col span={12}>
                          <strong>Weight:</strong> {athlete.weight} lbs
                        </Col>
                      )}
                      {athlete.hometown && (
                        <Col span={12}>
                          <strong>Hometown:</strong> {athlete.hometown}
                        </Col>
                      )}
                      {athlete.highSchool && (
                        <Col span={12}>
                          <strong>High School:</strong> {athlete.highSchool}
                        </Col>
                      )}
                      {athlete.college && (
                        <Col span={12}>
                          <strong>College:</strong> {athlete.college}
                        </Col>
                      )}
                    </Row>

                    {athlete.socialMediaLinks &&
                      athlete.socialMediaLinks.length > 0 && (
                        <div style={{ marginTop: "16px" }}>
                          <strong>Social Media:</strong>
                          <div>
                            {athlete.socialMediaLinks.map((link: string, idx: number) => (
                              <a
                                key={idx}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ marginRight: "12px" }}
                              >
                                {link}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                  </Col>
                </Row>
              </Card>

              {/* Rating Breakdown */}
              <GetRatingBreakdownController athleteId={id}>
                {({ loading: breakdownLoading, breakdown, error: breakdownError }) => {
                  if (breakdownLoading) {
                    return (
                      <Card style={{ marginTop: 24, textAlign: "center" }}>
                        <Spin />
                      </Card>
                    );
                  }

                  if (breakdownError || !breakdown) {
                    return null;
                  }

                  return this.renderRatingBreakdown(breakdown);
                }}
              </GetRatingBreakdownController>

              {/* Performance Stats */}
              {athlete.performanceStats && athlete.performanceStats.length > 0 && (
                <Card title="Performance Stats" style={{ marginTop: 24 }}>
                  <Row gutter={[16, 16]}>
                    {athlete.performanceStats.map((stat: any) => (
                      <Col key={stat.id} xs={24} sm={12} md={8}>
                        <Card type="inner">
                          <div style={{ fontSize: "16px", fontWeight: "bold" }}>
                            {stat.statName}
                          </div>
                          <div style={{ fontSize: "24px", color: "#1890ff" }}>
                            {stat.statValue} {stat.unit}
                          </div>
                          {stat.eventName && (
                            <div style={{ fontSize: "12px", color: "#999" }}>
                              {stat.eventName}
                            </div>
                          )}
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Card>
              )}

              {/* Videos */}
              {athlete.videos && athlete.videos.length > 0 && (
                <Card title="Highlight Videos" style={{ marginTop: 24 }}>
                  <Row gutter={[16, 16]}>
                    {athlete.videos.map((video: any) => (
                      <Col key={video.id} xs={24} sm={12} md={8}>
                        <Card
                          type="inner"
                          title={video.title || "Highlight"}
                          extra={
                            video.videoType && <Tag>{video.videoType}</Tag>
                          }
                        >
                          {video.description && <p>{video.description}</p>}
                          <a
                            href={video.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Watch Video
                          </a>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                </Card>
              )}
            </div>
          );
        }}
      </ViewAthleteController>
    );
  }
}



================================================
FILE: packages/web/src/modules/changePassword/ChangePasswordConnector.tsx
================================================
import * as React from "react";
import { RouteComponentProps } from "react-router-dom";
import { ChangePasswordController } from "@abb/controller";

import { ChangePasswordView } from "./ui/ChangePasswordView";

export class ChangePasswordConnector extends React.PureComponent<
  RouteComponentProps<{
    key: string;
  }>
> {
  onFinish = () => {
    this.props.history.push("/login");
  };

  render() {
    const {
      match: {
        params: { key }
      }
    } = this.props;
    console.log(key);
    return (
      <ChangePasswordController>
        {({ submit }) => (
          <ChangePasswordView
            onFinish={this.onFinish}
            token={key}
            submit={submit}
          />
        )}
      </ChangePasswordController>
    );
  }
}



================================================
FILE: packages/web/src/modules/changePassword/ui/ChangePasswordView.tsx
================================================
import * as React from "react";
import { Form as AntForm, Icon, Button } from "antd";
import { withFormik, FormikProps, Field, Form } from "formik";
import {
  NormalizedErrorMap,
  ForgotPasswordChangeMutationVariables
} from "@abb/controller";
import { changePasswordSchema } from "@abb/common";

import { InputField } from "../../shared/InputField";

const FormItem = AntForm.Item;

interface FormValues {
  newPassword: string;
}

interface Props {
  onFinish: () => void;
  token: string;
  submit: (
    values: ForgotPasswordChangeMutationVariables
  ) => Promise<NormalizedErrorMap | null>;
}

class C extends React.PureComponent<FormikProps<FormValues> & Props> {
  render() {
    return (
      <Form style={{ display: "flex" }}>
        <div style={{ width: 400, margin: "auto" }}>
          <Field
            name="newPassword"
            type="password"
            placeholder="New Password"
            prefix={
              <Icon type="lock" style={{ color: "rgba(0,0,0,.25)" }} /> as any
            }
            component={InputField}
          />
          <FormItem>
            <Button
              type="primary"
              htmlType="submit"
              className="login-form-button"
            >
              change password
            </Button>
          </FormItem>
        </div>
      </Form>
    );
  }
}

export const ChangePasswordView = withFormik<Props, FormValues>({
  validationSchema: changePasswordSchema,
  mapPropsToValues: () => ({ newPassword: "" }),
  handleSubmit: async ({ newPassword }, { props, setErrors }) => {
    const errors = await props.submit({ newPassword, key: props.token });
    if (errors) {
      setErrors(errors);
    } else {
      props.onFinish();
    }
  }
})(C);



================================================
FILE: packages/web/src/modules/forgotPassword/ForgotPasswordConnector.tsx
================================================
import * as React from "react";
import { ForgotPasswordController } from "@abb/controller";
import { RouteComponentProps } from "react-router-dom";

import { ForgotPasswordView } from "./ui/ForgotPasswordView";

export class ForgotPasswordConnector extends React.PureComponent<
  RouteComponentProps<{}>
> {
  onFinish = () => {
    this.props.history.push("/m/reset-password", {
      message: "check your email to reset your password"
    });
  };

  render() {
    return (
      <ForgotPasswordController>
        {({ submit }) => (
          <ForgotPasswordView onFinish={this.onFinish} submit={submit} />
        )}
      </ForgotPasswordController>
    );
  }
}



================================================
FILE: packages/web/src/modules/forgotPassword/ui/ForgotPasswordView.tsx
================================================
import * as React from "react";
import { Form as AntForm, Icon, Button } from "antd";
import { withFormik, FormikProps, Field, Form } from "formik";
import { NormalizedErrorMap } from "@abb/controller";

import { InputField } from "../../shared/InputField";

const FormItem = AntForm.Item;

interface FormValues {
  email: string;
}

interface Props {
  onFinish: () => void;
  submit: (values: FormValues) => Promise<NormalizedErrorMap | null>;
}

class C extends React.PureComponent<FormikProps<FormValues> & Props> {
  render() {
    return (
      <Form style={{ display: "flex" }}>
        <div style={{ width: 400, margin: "auto" }}>
          <Field
            name="email"
            prefix={
              <Icon type="user" style={{ color: "rgba(0,0,0,.25)" }} /> as any
            }
            placeholder="Email"
            component={InputField}
          />
          <FormItem>
            <Button
              type="primary"
              htmlType="submit"
              className="login-form-button"
            >
              reset password
            </Button>
          </FormItem>
        </div>
      </Form>
    );
  }
}

export const ForgotPasswordView = withFormik<Props, FormValues>({
  mapPropsToValues: () => ({ email: "" }),
  handleSubmit: async (values, { props, setErrors }) => {
    const errors = await props.submit(values);
    if (errors) {
      setErrors(errors);
    } else {
      props.onFinish();
    }
  }
})(C);



================================================
FILE: packages/web/src/modules/listing/create/CreateListingConnector.tsx
================================================
import * as React from "react";
import { RouteComponentProps } from "react-router-dom";
import { FormikActions } from "formik";
import { withCreateListing, WithCreateListing } from "@abb/controller";
import { ListingFormValues, ListingForm } from "../shared/ListingForm";

class C extends React.PureComponent<
  RouteComponentProps<{}> & WithCreateListing
> {
  submit = async (
    values: ListingFormValues,
    { setSubmitting }: FormikActions<ListingFormValues>
  ) => {
    await this.props.createListing(values);
    setSubmitting(false);
  };

  render() {
    return <ListingForm submit={this.submit} />;
  }
}

export const CreateListingConnector = withCreateListing(C);



================================================
FILE: packages/web/src/modules/listing/delete/DemoDelete.tsx
================================================
import * as React from "react";
import { Mutation } from "react-apollo";
import gql from "graphql-tag";

export class DemoDelete extends React.PureComponent {
  render() {
    return (
      <Mutation
        mutation={gql`
          mutation {
            deleteListing(id: "2a376028-384e-4440-b941-a5c1baf4be0c")
          }
        `}
      >
        {mutate => <button onClick={() => mutate()}>delete listing</button>}
      </Mutation>
    );
  }
}



================================================
FILE: packages/web/src/modules/listing/edit/EditListingConnector.tsx
================================================
import * as React from "react";
import { ViewListing, UpdateListing } from "@abb/controller";
import { RouteComponentProps } from "react-router-dom";
import { ListingForm, defaultListingFormValues } from "../shared/ListingForm";

export class EditListingConnector extends React.PureComponent<
  RouteComponentProps<{
    listingId: string;
  }>
> {
  render() {
    const {
      match: {
        params: { listingId }
      }
    } = this.props;
    return (
      <ViewListing listingId={listingId}>
        {data => {
          console.log(data);
          if (!data.listing) {
            return <div>...loading</div>;
          }

          const { id: _, owner: ___, ...listing } = data.listing;

          return (
            <UpdateListing>
              {({ updateListing }) => (
                <ListingForm
                  initialValues={{
                    ...defaultListingFormValues,
                    ...listing
                  }}
                  submit={async values => {
                    const { __typename: ____, ...newValues } = values as any;

                    if (newValues.pictureUrl) {
                      const parts = newValues.pictureUrl.split("/");
                      newValues.pictureUrl = parts[parts.length - 1];
                    }

                    const result = await updateListing({
                      variables: {
                        input: newValues,
                        listingId
                      }
                    });

                    console.log(result);
                  }}
                />
              )}
            </UpdateListing>
          );
        }}
      </ViewListing>
    );
  }
}



================================================
FILE: packages/web/src/modules/listing/find/Fin