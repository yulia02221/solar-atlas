// All scene files are local. Keep existing preferences; initialize this copy once.
try {
  if (!localStorage.getItem('solar-atlas.local-ready.v2')) {
    localStorage.setItem('solar-atlas.spec-ack.v3', '1');
    localStorage.setItem('solar-atlas.installed-version.v1', '12ee4054b6c6212f');
    localStorage.setItem('solar-atlas.installed-tier.v1', 'MEDIUM');
    localStorage.setItem('atlas.onboarding.v8', 'done');
    if (!localStorage.getItem('solar-atlas:graphics:v3')) {
      localStorage.setItem('solar-atlas:graphics:v3', JSON.stringify({preset:'MEDIUM',resolution:.9,smaa:false,particleDensity:.65,textureQuality:'balanced',bloomEnabled:false,vignette:true,grain:false,fps:false}));
    }
    sessionStorage.setItem('atlas.music.handoff', JSON.stringify({enabled:false,at:Date.now()}));
    localStorage.setItem('solar-atlas.local-ready.v2', '1');
  }
} catch {}
