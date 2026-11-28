jest.mock('../src/models/model', () => ({
  listar: jest.fn(),
  buscar: jest.fn(),
  crear: jest.fn(),
  actualizar: jest.fn(),
  eliminar: jest.fn()
}));
const request = require('supertest');
const app = require('../src/app');
const Model = require('../src/models/model');
describe('API cursos', () => {
  beforeEach(() => jest.clearAllMocks());
  test('GET lista los registros', async () => {
    Model.listar.mockResolvedValue([{ id: 1 }]);
    const response = await request(app).get('/api/cursos');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });
  test('GET por ID devuelve 404 si no existe', async () => {
    Model.buscar.mockResolvedValue(null);
    const response = await request(app).get('/api/cursos/999');
    expect(response.status).toBe(404);
  });
  test('POST valida campos obligatorios', async () => {
    const response = await request(app).post('/api/cursos').send({});
    expect(response.status).toBe(400);
  });
});
