// Ersatz: die vorberechnete Innenlicht-Rechnung der Kathedrale von Savona gibt es hier nicht.
export const uD={}; export const GLSL_TESTA=`
#define uLc 0
#define uLs 0
#define uLt 0
#define uLf 0
#define uKt 0.
#define uKc vec3(0.)
#define uKs vec3(0.)
#define uKf vec3(0.)
vec3 inF(vec3 w){ return w; } bool dentroD(vec3 q){ return false; } vec3 vetrata(vec3 q){ return vec3(1.); } vec4 sonda(int t,vec3 q){ return vec4(0.); } float irr(vec4 s,vec3 n){ return 0.; }
`;
