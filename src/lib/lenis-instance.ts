import type Lenis from 'lenis'

let _lenis: Lenis | null = null

export const setLenisInstance = (l: Lenis) => { _lenis = l }
export const getLenisInstance = () => _lenis
