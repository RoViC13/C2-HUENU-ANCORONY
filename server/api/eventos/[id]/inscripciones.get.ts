export default defineEventHandler(async (event) => {

  const id = getRouterParam(event, 'id')

  return await prisma.inscripcion.findMany({
    where: {
      eventoId: Number(id)
    },

    orderBy: {
      fechaRegistro: 'desc'
    }
  })

})