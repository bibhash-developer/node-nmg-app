import 'dotenv/config'; // or use import dotenv from 'dotenv'; dotenv.config();

const PORT = process.env.PORT || 8081;

const transformDesignation = (designation) => {
  return {
    id: designation.id,
    department_id: designation.department_id,
    department_name: designation.department_name,
    name: designation.name,
    desc: designation.desc,
    image: designation.image
      ? `http://localhost:${PORT}/public/uploads/${designation.image}`
      : null,
    file: designation.file
      ? `http://localhost:${PORT}/public/uploads/${designation.file}`
      : null,
    status: designation.status,
    createdAt: designation.created_at,
  };
};

const transformDesignations = (designations) => {
  return designations.map(transformDesignation);
};

export { transformDesignations };
