//con el post se crea un nuevo evento a partir de los datos recibidos en el body del request
//y se guardan en BD usando Prisma Client. Luego se devuelve el evento creado como respuesta al cliente.
export default defineEventHandler(async (event) => {
    // obtener el body desde el request recibido
    const body = await readBody(event)

    // extraer los datos del body
    const { titulo, fecha, lugar, imagen, valor } = body

    // formatear los datos para inserción
    const tituloNormalizado = typeof titulo === 'string' ? titulo.trim() : ''
    const lugarNormalizado = typeof lugar === 'string' ? lugar.trim() : ''
    const imagenNormalizada = typeof imagen === 'string' ? imagen.trim() : ''
    const valorNumero = Number(valor)

    // insertar en BD
    const evento = await prisma.evento.create({
        data: {
            titulo: tituloNormalizado,
            fecha: new Date(fecha),
            lugar: lugarNormalizado,
            imagen: imagenNormalizada,
            valor: valorNumero
        }
    })

    // enviar respuesta al cliente
    return {
        ok: true,
        evento
    }
})
