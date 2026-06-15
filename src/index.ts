type ClockValues = {
    dateNow: number,
    performanceNow: number,
}

function readClocks(): ClockValues {
    return { 
        dateNow: Date.now(),
        performanceNow: performance.now()
    }
}

function buildClockComparisonString(startupValues: ClockValues, requestValues: ClockValues) {
    const lines: string[] = []
    const log = (s = "") => lines.push(s)

    log("--- On startup values are ---")
    log()
    log("Date.now() == " + startupValues.dateNow)
    log("performance.now() == " + startupValues.performanceNow)
    log()
    log()

    log("--- On request values are ---")
    log()
    log("Date.now() == " + requestValues.dateNow)
    log("performance.now() == " + requestValues.performanceNow)

    return lines.join("\n")
}

const startupValues = readClocks()

const handler = async (): Promise<Response> => {
    const requestValues = readClocks()

    const log = buildClockComparisonString(startupValues, requestValues)

    console.log(log)
    return new Response(log, { headers: { "content-type": "text/plain; charset=utf-8" }})
}

export default { fetch: handler }