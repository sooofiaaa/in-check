# in-check 

This project is a ChatGPT-wrapper that will be used to analyze ingredients in cosmetic products and provide personalized insights. Users can input ingredient lists and receive information about the ingredients, which can help them determine whether the products are suitable for their skin type or contain potential allergens. Each analysis also includes ratings of the product on a scale from 1–5 in categories such as toxicity, how acne-prone it is, and how allergenic it is. The goal is to make it easier to navigate and understand cosmetic products and their ingredients based on individual needs. The GPT-wrapper utilizes the OpenAI API, and includes an intuitive graphical user interface.

---

## 🚀 Getting Started

To run this project locally, you will need to install Node.js and have access to the repository via SSH.

Follow the instructions below to install dependencies, set up your API key, and start the server.



### ⚙️ Prerequisites

Before installing and running this project, make sure you have:

- **Node.js** (version 18 or higher) installed.  

To check if you already have Node.js installed, run the following command:

```node -v```

If Node.js is installed, it will display the version number. Otherwise, download it from [Node.js official website](https://nodejs.org/).



### 🛠️ Project Setup

**1. Open your terminal and clone the repository (via SSH)**

In your terminal, run the following command to clone the repository:

```git clone git@gits-15.sys.kth.se:sofhul/in-check.git```

Then navigate into the project folder:

```cd in-check```

**2. Install dependencies**

Still in your terminal, install all required Node.js dependencies:

```npm install```

**3. Set up your API key**

- Copy the file named **.env.example** and rename the copy to **.env**.
- Open the newly created `.env` file.
- Replace the placeholder `your-api-key-here` with your actual OpenAI API key.

- **How to get your OpenAI API key:**
  - Go to [OpenAI's website](https://platform.openai.com/signup)
  - Create an account if you don't have one.
  - Navigate to the API Keys section and generate a new secret key.



### 🧪 Running and Using the Application

**1. Start the server**

In your terminal, start the server by running:

```node server.js```

If everything is working correctly, you should see a message like:

```🚀 Server is on http://localhost:3000```

**2. Explore the interface**

- Open your browser and go to:  

```http://localhost:3000```

- Here you can:
  - Enter a product name
  - Select a product type from the dropdown
  - Paste the list of ingredients
  - Click **Analyze** to get a detailed ingredient breakdown and ratings!

---

## 🖥️ Technologies Used

- Node.js
- Express.js
- OpenAI API
- JavaScript / HTML / CSS 
 


