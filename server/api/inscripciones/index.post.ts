
// crear inscripción
export default defineEventHandler(async (event) => {

  /* obtener body */
  const body = await readBody(event)

  /* normalizar datos */
  const nombre =
    typeof body.nombre === 'string'
      ? body.nombre.trim()
      : ''

  const apellido =
    typeof body.apellido === 'string'
      ? body.apellido.trim()
      : ''

  const email =
    typeof body.email === 'string'
      ? body.email.trim()
      : ''

  const eventoId = Number(body.eventoId)

  /* guardar inscripción */
  const inscripcion =
    await prisma.inscripcion.create({

      data: {
        nombre,
        apellido,
        email,
        eventoId
      }

    })

  return {
    ok: true,
    inscripcion
  }

})