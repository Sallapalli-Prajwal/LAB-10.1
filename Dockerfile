# Step 1: Use an official Node.js image from Docker Hub
FROM node:18

# Step 2: Create and set the working directory inside the container
WORKDIR /usr/src/app

# Step 3: Copy package.json and package-lock.json (if exists)
COPY package*.json ./

# Step 4: Install dependencies (only production dependencies for smaller image)
RUN npm install --production

# Step 5: Copy the rest of your application files
COPY . .

# Step 6: Expose the port that Cloud Run and Node.js will use
EXPOSE 8080

# Step 7: Define the command to start your app
CMD ["node", "app.js"]


