export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Cafe Sale Analytics",
    category: "Data Analytics",
    description:
      "Analyzing Cafe Sale data to identify sales trends, customer behavior, and transaction patterns..",
    image: "/images/projects/data-analysis.png",
    technologies: ["Python", "Pandas", "Matplotlib"],
    github: "https://github.com/nooooooa/cafe_sale_analytics",
  },
  {
    title: "Binus Peduli",
    category: "Web Development",
    description:
      "A web application built with Next.js, TypeScript, DBeaver, Railway, and MySQL.",
    image: "/images/projects/web-app.png",
    technologies: ["Next.js", "TypeScript", "DBeaver", "Railway", "MySQL"],
    github: "https://github.com/nooooooa/binus-peduli",
  },
  {
    title: "Inventory Management System",
    category: "Web Development",
    description:
      "A web application built with Spring Boot, PostgreSQL, Thymeleaf, and Bootstrap.",
    image: "/images/projects/inventory.png",
    technologies: ["Spring Boot", "PostgreSQL", "Thymeleaf", "Bootstrap"],
    github: "https://github.com/nooooooa/Inventory_system_management",
  },
  {
    title: "Churn Prediction Model",
    category: "Data Science",
    description:
      "A machine learning model for predicting customer churn based on historical data.",
    image: "/images/projects/churn.png",
    technologies: ["Python","Pandas","NumPy","SQL","PostgreSQL","Scikit-learn","Matplotlib","Seaborn"],
    github: "https://github.com/nooooooa/customer_churn_prediction",
  },
  {
    title: "Cafe Sale Analytics",
    category: "Data Analytics",
    description:
      "Cleaned 10,000 cafe transaction records and analyzed sales trends, product performance, and payment methods using Python, Pandas, and Matplotlib.",
    image: "/images/projects/data-analysis.png",
    technologies: ["Python", "Pandas", "Matplotlib"],
    github: "https://github.com/nooooooa/cafe_sale_analytics",
  },
  {
    title: "Cafe Sale Analytics",
    category: "Data Analytics",
    description:
      "Cleaned 10,000 cafe transaction records and analyzed sales trends, product performance, and payment methods using Python, Pandas, and Matplotlib.",
    image: "/images/projects/data-analysis.png",
    technologies: ["Python", "Pandas", "Matplotlib"],
    github: "https://github.com/nooooooa/cafe_sale_analytics",
  },
];