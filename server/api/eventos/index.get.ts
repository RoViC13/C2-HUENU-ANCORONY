//Con el get se obtiene la lista de eventos ordenada por fecha y título
//
export default defineEventHandler(async () => {
    
    return await prisma.evento.findMany({
        orderBy:[{fecha:'asc'}],
        include:{_count:{select:{inscripciones:true}}}
    })
})