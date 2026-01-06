export const resizeCanvas = (canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) => {
	const dpr = window.devicePixelRatio ?? 1
	const width = Math.floor(canvas.clientWidth * dpr)
	const height = Math.floor(canvas.clientHeight * dpr)

	if(canvas.width !== width || canvas.height !== height){
		canvas.width = width
		canvas.height = height
		gl.viewport(0,0, width, height)
	}
}

export const createShader = (gl: WebGL2RenderingContext, type: GLenum, source: string) => {
	const shader = gl.createShader(type)
	if(!shader) {
		throw new Error('Could Not Create Shader')
	}
	gl.shaderSource(shader, source)
	gl.compileShader(shader)
	return shader
}

function getUniforms<T extends readonly string[]>(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  keys: T,
): Record<T[number], WebGLUniformLocation | null> {
  return Object.fromEntries(
    keys.map(k => [k, gl.getUniformLocation(program, k)])
  ) as Record<T[number], WebGLUniformLocation | null>
}

function getAttributes<T extends readonly string[]>(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
  keys: T,
): Record<T[number], GLint> {
  return Object.fromEntries(
    keys.map(k => [k, gl.getUniformLocation(program, k)])
  ) as Record<T[number], GLint>
}

export function createProgram<
	U extends readonly string[],
	A extends readonly string[]
>(
	gl: WebGL2RenderingContext,
	vertexShader: WebGLShader,
	fragmentShader: WebGLShader,
	uniformNames: U,
	attributeNames: A 
) {
	const program = gl.createProgram()
	gl.attachShader(program, vertexShader)
	gl.attachShader(program, fragmentShader)

	gl.linkProgram(program)

	if(!gl.getProgramParameter(program, gl.LINK_STATUS)){
		console.log(gl.getShaderInfoLog(vertexShader))
		console.log(gl.getShaderInfoLog(fragmentShader))
		throw new Error('Could Not Create Program')
	}

	const uniformLocations = getUniforms(gl, program, uniformNames)

	const attributeLocations = getAttributes(gl, program, attributeNames)

	return {
		program,
		uniformLocations,
		attributeLocations,
	}
}
