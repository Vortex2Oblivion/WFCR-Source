// Automatically converted with https://github.com/TheLeerName/ShadertoyToFlixel

#pragma header

#define iResolution vec3(openfl_TextureSize, 0.)
#define iChannel0 bitmap
#define texture flixel_texture2D

// end of ShadertoyToFlixel header

uniform vec3 targetColor;
uniform vec3 replaceColor;

uniform float threshold;
uniform float softness;


void mainImage( out vec4 fragColor, in vec2 fragCoord ){
    vec2 uv = fragCoord.xy / iResolution.xy;
    vec3 currentColor = texture(iChannel0,uv).rgb;
    
    vec3 _targetColor = targetColor / 255.0;
    vec3 _replaceColor = replaceColor / 255.0;
    
    
    float diff = distance(currentColor, _targetColor) - threshold;
  
    float factor = clamp(diff / softness, 0.0, 1.0);
  
        
    fragColor = vec4(mix(_replaceColor, currentColor, factor), texture(iChannel0, fragCoord / iResolution.xy).a);
}

void main() {
	mainImage(gl_FragColor, openfl_TextureCoordv*openfl_TextureSize);
}