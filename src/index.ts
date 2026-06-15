type ClockValues = {
    dateNow: number,
    performanceNow: number,
    hrtimeNs: number
}

function readClocks(): ClockValues {
    return { 
        dateNow: Date.now(),
        performanceNow: performance.now(),
        hrtimeNs: (globalThis as any).process?.hrtime ? (globalThis as any).process.hrtime.bigint() : "hrtime not present."
    }
}

function buildClockComparisonString(startupValues: ClockValues, requestValues: ClockValues) {
    const lines: string[] = []
    const log = (s = "") => lines.push(s)

    log("--- On startup values are ---")
    log()
    log("Date.now() == " + startupValues.dateNow)
    log("performance.now() == " + startupValues.performanceNow)
    log("process.hrtime.bigint() == " + startupValues.hrtimeNs)
    log()
    log()

    log("--- On request values are ---")
    log()
    log("Date.now() == " + requestValues.dateNow)
    log("performance.now() == " + requestValues.performanceNow)
    log("process.hrtime.bigint() == " + requestValues.hrtimeNs)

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