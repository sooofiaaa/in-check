# in-check 

This project is a **ChatGPT-wrapper** that analyzes ingredients in cosmetic products and provides clear, structured explanations. Users enter a product's **name** and **type**, and paste in its **ingredients**. Based on that input, they receive clear explanations for each ingredient, along with an overall rating from 1–5 in three key categories: **toxicity**, **acne-causing potential**, and **allergenic risk**. The goal is to make it easier to navigate and understand cosmetic products and their ingredients, so users can better assess which products may suit their individual needs.

The backend is powered by a **Node.js server** and connects to the **OpenAI API** to generate customized analyses.

The project also includes an intuitive **graphical user interface**, including a **history function** that lets users view previous analyses.

The codebase is organized into two main folders:
- `backend` – contains the server logic and GPT integration
- `frontend` – handles the user interface

The **Node server** and the **connection to GPT** via the OpenAI API are implemented in `backend/server.js`.

The **custom prompt** used for the GPT analysis is located in `backend/prompt.txt`.

---

## 🚀 Getting Started

To run this project locally, you need to have **Node.js installed** and your own **OpenAI API key**.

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

In your terminal, navigate to the `backend` folder:

```cd backend```

Then start the server by running:

```node server.js```

If everything is working correctly, you should see a message like:

```🚀 Server is on http://localhost:3000```

**2. Explore the interface**

Open your browser and go to:  

```http://localhost:3000```

You’ll land on the start page. From there, proceed to the analysis page where you can:
- Enter a product name
- Select a suitable product type from the dropdown
- Paste the product's full ingredient list
- Click **Analyze** to start the analysis and get explanations and ratings

On the right-hand side, you’ll also find a history panel where you can revisit previously analyzed products. 

---

## 🖥️ Technologies Used

These are the main tools and libraries used in the project:
- Node.js
- Express.js
- OpenAI API
- JavaScript / HTML / CSS 
 


