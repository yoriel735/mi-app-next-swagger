/**
 * @swagger
 * /api/product:
 *   post:
 *     summary: Agregar un nuevo producto
 *     description: Crea un nuevo producto. Requiere nombre y precio.
 *     tags:
 *       - Product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 example: Monitor
 *               price:
 *                 type: number
 *                 example: 250
 *     responses:
 *       201:
 *         description: Producto agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Producto agregado
 *                 product:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: Monitor
 *                     price:
 *                       type: number
 *                       example: 250
 *       400:
 *         description: Faltan campos requeridos (name o price)
 *       500:
 *         description: Error interno del servidor
 */
export async function POST(req) {
    try {
      const body = await req.json();
      
      if (!body.name || !body.price) {
        return Response.json({ message: "Nombre y precio son requeridos" }, { status: 400 });
      }
  
      return Response.json({ message: "Producto agregado", product: body }, { status: 201 });
    } catch (error) {
      return Response.json({ message: "Error en la solicitud" }, { status: 500 });
    }
  }

