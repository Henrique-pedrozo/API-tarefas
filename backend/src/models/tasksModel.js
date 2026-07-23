//Todos arquivos que Lidam com banco de dados esta dentro desta pasta models
const connection = require("./connection");

const getAll = async () => {
  const [tasks] = await connection.execute("SELECT * FROM tasks");
  return tasks;
};

const getById = async (id) => {
  const [tasks] = await connection.execute("SELECT * FROM tasks WHERE id = ?", [id]);

  return tasks;
}

const createTask = async (task) => {
  const { title } = task;

  const dateUTC = new Date(Date.now()).toUTCString();

  const [createdTask] = await connection.execute('INSERT INTO tasks(title, status, created_at) VALUES (?, ?, ?)', [title, 'pendente', dateUTC]);

  return { insertId: createdTask.insertId };
}

const deleteTask = async (id) => {
  const removedTask = await connection.execute('DELETE FROM tasks WHERE id = ?', [id]);
  return removedTask;
};

const updateTask = async (id, task) => {
  const { title, status } = task;

  const [updatedTask] = await connection.execute('UPDATE tasks SET title = ?, status = ? WHERE id = ?', [title, status, id]);

  return updatedTask;
};


module.exports = { //Exportando todas as funções
  getAll,
  getById,
  createTask,
  deleteTask,
  updateTask,
};
