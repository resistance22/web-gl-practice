import './style.css'
import { createProgram, createShader, resizeCanvas } from './utils'
import vertexShaderSrc from './shaders/1.vertex.glsl?raw'
import fragmentShaderSrc from './shaders/1.fragment.glsl?raw'

const FPS = 30
const FRAME_DURATION = 1000/30
const UNIFORMS = ['uPosition', 'uSize'] as const

function main(){
	const canvas = document.createElement('canvas')
	const app = document.getElementById('app')
	if(!app) {
		throw new Error('No app')
	}

	app.appendChild(canvas)

	const ctx = canvas.getContext('webgl2')
	if(!ctx){
		throw new Error('No app')
	}

	resizeCanvas(canvas, ctx)

	const vertexShader = createShader(ctx, ctx.VERTEX_SHADER, vertexShaderSrc)
	const fragmentShader = createShader(ctx, ctx.FRAGMENT_SHADER, fragmentShaderSrc)
	const {program, uniformLocations } = createProgram(ctx, vertexShader, fragmentShader, UNIFORMS, [])
	

	const loop = (t: number) => {
		console.log(t)

		requestAnimationFrame(loop)
	}

	requestAnimationFrame(loop)

	ctx.useProgram(program)

	ctx.uniform1f(uniformLocations.uSize, 200)
	ctx.uniform2f(uniformLocations.uPosition, 0, 0)

	ctx.drawArrays(ctx.POINTS, 0, 1)
}

main()
