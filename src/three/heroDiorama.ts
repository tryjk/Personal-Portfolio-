import * as THREE from 'three';
import {
  createBrushedMetalTexture,
  createContactShadowPlane,
  createOledDisplayTexture,
  createTerminalScreenTexture,
  createVentedBezelTexture,
} from './webglUtils';

export type HeroHotspotId = 'avatar' | 'workstation' | 'server' | 'firewall' | 'coffee';

export interface HeroDioramaHandle {
  root: THREE.Group;
  interactables: THREE.Object3D[];
  highlightPart: (id: HeroHotspotId | null) => void;
  updateIdle: (elapsed: number) => void;
}

/**
 * Builds a grounded, composite multi-part 3D SysAdmin Command Desk diorama
 * featuring a seated 3D avatar of Jainil actively working at his dual-monitor rig,
 * alongside a 4U server rack, UTM firewall appliance, steaming coffee mug, and desk plant.
 */
export function buildHeroDiorama(maxAnisotropy: number, isSoftwareGl: boolean): HeroDioramaHandle {
  const root = new THREE.Group();
  const interactables: THREE.Object3D[] = [];
  const highlightRings = new Map<HeroHotspotId, THREE.Mesh>();

  const brushedTex = createBrushedMetalTexture(maxAnisotropy);
  const ventedTex = createVentedBezelTexture(maxAnisotropy);

  // Shared PBR materials with distinct roughness / metalness contrast
  const matteDeskMat = new THREE.MeshStandardMaterial({
    color: 0x1b2435,
    roughness: 0.78,
    metalness: 0.08,
  });
  const feltMat = new THREE.MeshStandardMaterial({
    color: 0x0f1623,
    roughness: 0.94,
    metalness: 0.02,
  });
  const brushedAluminumMat = new THREE.MeshStandardMaterial({
    color: 0x8ea0b8,
    roughness: 0.28,
    metalness: 0.85,
    bumpMap: brushedTex,
    bumpScale: 0.008,
  });
  const darkChassisMat = new THREE.MeshStandardMaterial({
    color: 0x141c2b,
    roughness: 0.42,
    metalness: 0.65,
    bumpMap: brushedTex,
    bumpScale: 0.006,
  });
  const cobaltAccentMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    roughness: 0.25,
    metalness: 0.72,
    emissive: 0x0369a1,
    emissiveIntensity: 0.28,
  });
  const ledCyanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  });
  const ledGreenMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x22c55e,
    emissiveIntensity: 1.3,
    roughness: 0.2,
  });

  // Ground contact shadow
  const shadowPlane = createContactShadowPlane(3.2, 0.48);
  root.add(shadowPlane);

  // Architectural circular base stage plinth
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.82,
    metalness: 0.15,
  });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.78, 0.07, 48), plinthMat);
  plinth.position.y = 0.035;
  plinth.receiveShadow = !isSoftwareGl;
  root.add(plinth);

  const plinthTrim = new THREE.Mesh(
    new THREE.TorusGeometry(2.66, 0.012, 12, 64),
    cobaltAccentMat,
  );
  plinthTrim.rotation.x = Math.PI / 2;
  plinthTrim.position.y = 0.072;
  root.add(plinthTrim);

  // === 1. Architectural Desk ===
  const deskGroup = new THREE.Group();
  const deskY = 1.05;

  const topShape = new THREE.Shape();
  const dw = 2.6;
  const dd = 1.25;
  const cr = 0.08;
  topShape.moveTo(-dw / 2 + cr, -dd / 2);
  topShape.lineTo(dw / 2 - cr, -dd / 2);
  topShape.quadraticCurveTo(dw / 2, -dd / 2, dw / 2, -dd / 2 + cr);
  topShape.lineTo(dw / 2, dd / 2 - cr);
  topShape.quadraticCurveTo(dw / 2, dd / 2, dw / 2 - cr, dd / 2);
  topShape.lineTo(-dw / 2 + cr, dd / 2);
  topShape.quadraticCurveTo(-dw / 2, dd / 2, -dw / 2, dd / 2 - cr);
  topShape.lineTo(-dw / 2, -dd / 2 + cr);
  topShape.quadraticCurveTo(-dw / 2, -dd / 2, -dw / 2 + cr, -dd / 2);

  const topGeo = new THREE.ExtrudeGeometry(topShape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  topGeo.rotateX(Math.PI / 2);
  const deskTop = new THREE.Mesh(topGeo, matteDeskMat);
  deskTop.position.set(-0.22, deskY, -0.15);
  deskTop.castShadow = !isSoftwareGl;
  deskTop.receiveShadow = !isSoftwareGl;
  deskGroup.add(deskTop);

  const deskMatMesh = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.012, 0.54), feltMat);
  deskMatMesh.position.set(-0.22, deskY + 0.018, 0.08);
  deskGroup.add(deskMatMesh);

  const legGeo = new THREE.BoxGeometry(0.06, deskY - 0.08, 0.06);
  const legPositions: [number, number][] = [
    [-1.4, -0.63],
    [-1.4, 0.33],
    [0.96, -0.63],
    [0.96, 0.33],
  ];
  legPositions.forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, brushedAluminumMat);
    leg.position.set(lx, (deskY - 0.08) / 2 + 0.07, lz);
    leg.castShadow = !isSoftwareGl;
    deskGroup.add(leg);
  });

  const crossbar = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.045, 0.05), brushedAluminumMat);
  crossbar.position.set(-0.22, 0.34, -0.61);
  deskGroup.add(crossbar);
  root.add(deskGroup);

  const registerHotspot = (
    id: HeroHotspotId,
    group: THREE.Object3D,
    ringRadius: number,
    ringPos: THREE.Vector3,
    proxySize: [number, number, number],
    proxyCenter: THREE.Vector3,
  ) => {
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(ringRadius * 0.86, ringRadius, 36), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(ringPos);
    root.add(ring);
    highlightRings.set(id, ring);

    const proxy = new THREE.Mesh(
      new THREE.BoxGeometry(proxySize[0], proxySize[1], proxySize[2]),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    proxy.position.copy(proxyCenter);
    proxy.userData.hotspotId = id;
    group.add(proxy);
    interactables.push(proxy);
  };

  // === 2. Seated 3D Avatar of Jainil Working on System + Ergonomic Chair ===
  const avatarGroup = new THREE.Group();
  // Positioned seated in front of the desk facing the monitors (-Z)
  avatarGroup.position.set(-0.22, 0.07, 0.78);

  const chairLeatherMat = new THREE.MeshStandardMaterial({
    color: 0x161f30,
    roughness: 0.72,
    metalness: 0.12,
  });
  const hoodieMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.86,
    metalness: 0.04,
  });
  const hoodieTrimMat = new THREE.MeshStandardMaterial({
    color: 0x075985,
    roughness: 0.88,
    metalness: 0.04,
  });
  const jeansMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.9,
    metalness: 0.02,
  });
  const sneakerMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.65,
    metalness: 0.05,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xdba46c,
    roughness: 0.62,
    metalness: 0.03,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.85,
    metalness: 0.05,
  });
  const beardMat = new THREE.MeshStandardMaterial({
    color: 0x261d17,
    roughness: 0.9,
    metalness: 0.02,
  });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.15,
    metalness: 0.3,
    transparent: true,
    opacity: 0.32,
  });

  // Ergonomic Swivel Chair (5-star base, gas lift, seat, contoured backrest, armrests)
  const chairGroup = new THREE.Group();
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.34), brushedAluminumMat);
    spoke.position.set(Math.sin(a) * 0.17, 0.045, Math.cos(a) * 0.17);
    spoke.rotation.y = a;
    chairGroup.add(spoke);

    const caster = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.03, 10), darkChassisMat);
    caster.rotation.z = Math.PI / 2;
    caster.position.set(Math.sin(a) * 0.32, 0.024, Math.cos(a) * 0.32);
    chairGroup.add(caster);
  }
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.44, 14), darkChassisMat);
  piston.position.y = 0.27;
  chairGroup.add(piston);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.52), chairLeatherMat);
  seat.position.set(0, 0.52, 0.04);
  seat.castShadow = !isSoftwareGl;
  chairGroup.add(seat);

  const backSpine = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.68, 0.05), darkChassisMat);
  backSpine.position.set(0, 0.85, 0.32);
  backSpine.rotation.x = -0.08;
  chairGroup.add(backSpine);

  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.54, 0.08), chairLeatherMat);
  backrest.position.set(0, 0.94, 0.27);
  backrest.rotation.x = -0.08;
  backrest.castShadow = !isSoftwareGl;
  chairGroup.add(backrest);

  const backAccent = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.088), cobaltAccentMat);
  backAccent.position.set(0, 1.12, 0.26);
  chairGroup.add(backAccent);

  [-0.31, 0.31].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.24, 0.04), darkChassisMat);
    post.position.set(ax, 0.64, 0.04);
    chairGroup.add(post);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.032, 0.3), chairLeatherMat);
    pad.position.set(ax, 0.77, 0.0);
    chairGroup.add(pad);
  });
  avatarGroup.add(chairGroup);

  // Seated Legs (thighs forward under desk + shins down + sneakers)
  [-0.12, 0.12].forEach((lx) => {
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.3, 6, 12), jeansMat);
    thigh.rotation.x = Math.PI / 2;
    thigh.position.set(lx, 0.62, -0.14);
    avatarGroup.add(thigh);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.36, 6, 12), jeansMat);
    shin.position.set(lx, 0.34, -0.32);
    avatarGroup.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.075, 0.2), sneakerMat);
    shoe.position.set(lx, 0.055, -0.37);
    avatarGroup.add(shoe);
  });

  // Upper Body (Hoodie Torso + Hood Collar + Drawstrings)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.94, 0.02);
  torsoGroup.rotation.x = 0.1; // Slight attentive forward lean toward screen

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.32, 8, 16), hoodieMat);
  torso.scale.set(1.06, 1, 0.78);
  torso.castShadow = !isSoftwareGl;
  torsoGroup.add(torso);

  const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.055, 10, 20), hoodieTrimMat);
  hoodCollar.rotation.x = Math.PI / 2 + 0.25;
  hoodCollar.position.set(0, 0.24, 0.02);
  torsoGroup.add(hoodCollar);

  // Drawstrings
  [-0.045, 0.045].forEach((dx) => {
    const stringMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.007, 0.007, 0.16, 8),
      sneakerMat,
    );
    stringMesh.position.set(dx, 0.12, -0.165);
    torsoGroup.add(stringMesh);
  });

  // Articulated Arms & Hands Reaching Forward onto the Keyboard & Mouse
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.23, 0.16, -0.02);
  const leftUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.22, 6, 10), hoodieMat);
  leftUpper.position.set(-0.03, -0.12, -0.08);
  leftUpper.rotation.x = 0.6;
  leftUpper.rotation.z = -0.18;
  leftArmPivot.add(leftUpper);

  const leftForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.26, 6, 10), hoodieMat);
  leftForearm.position.set(0.05, -0.17, -0.32);
  leftForearm.rotation.x = Math.PI / 2 - 0.1;
  leftForearm.rotation.z = -0.25;
  leftArmPivot.add(leftForearm);

  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), skinMat);
  leftHand.scale.set(1.1, 0.72, 1.2);
  leftHand.position.set(0.12, -0.16, -0.5);
  leftArmPivot.add(leftHand);
  torsoGroup.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.23, 0.16, -0.02);
  const rightUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.22, 6, 10), hoodieMat);
  rightUpper.position.set(0.03, -0.12, -0.08);
  rightUpper.rotation.x = 0.6;
  rightUpper.rotation.z = 0.18;
  rightArmPivot.add(rightUpper);

  const rightForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.26, 6, 10), hoodieMat);
  rightForearm.position.set(-0.02, -0.17, -0.32);
  rightForearm.rotation.x = Math.PI / 2 - 0.1;
  rightForearm.rotation.z = 0.12;
  rightArmPivot.add(rightForearm);

  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), skinMat);
  rightHand.scale.set(1.1, 0.72, 1.2);
  rightHand.position.set(-0.04, -0.16, -0.5);
  rightArmPivot.add(rightHand);
  torsoGroup.add(rightArmPivot);

  // Neck + Head Group (turns slightly while working)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.34, -0.01);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.12, 12), skinMat);
  neck.position.y = 0.02;
  headGroup.add(neck);

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.175, 22, 18), skinMat);
  headMesh.scale.set(0.95, 1.06, 0.98);
  headMesh.position.y = 0.19;
  headMesh.castShadow = !isSoftwareGl;
  headGroup.add(headMesh);

  // Subtle beard/stubble jaw contour
  const beard = new THREE.Mesh(
    new THREE.SphereGeometry(0.172, 18, 12, 0, Math.PI * 2, Math.PI * 0.58, Math.PI * 0.42),
    beardMat,
  );
  beard.scale.set(0.95, 1.02, 1.0);
  beard.position.set(0, 0.185, -0.012);
  headGroup.add(beard);

  // Stylized dark hair volume
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.182, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat,
  );
  hairCap.scale.set(0.98, 1.04, 1.02);
  hairCap.position.set(0, 0.21, 0.015);
  headGroup.add(hairCap);

  const hairQuiff = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.065, 0.12), hairMat);
  hairQuiff.position.set(0, 0.36, -0.07);
  hairQuiff.rotation.x = 0.25;
  headGroup.add(hairQuiff);

  // Eyeglasses facing the monitors (-Z)
  [-0.062, 0.062].forEach((gx) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.008, 8, 18), darkChassisMat);
    rim.position.set(gx, 0.2, -0.165);
    headGroup.add(rim);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.038, 16), lensMat);
    lens.position.set(gx, 0.2, -0.166);
    lens.rotation.y = Math.PI;
    headGroup.add(lens);
  });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 0.01), darkChassisMat);
  bridge.position.set(0, 0.205, -0.165);
  headGroup.add(bridge);

  // Over-ear SysAdmin Headset with Cobalt Accent LEDs & Boom Mic
  const headband = new THREE.Mesh(
    new THREE.TorusGeometry(0.195, 0.018, 10, 28, Math.PI),
    darkChassisMat,
  );
  headband.position.set(0, 0.21, 0);
  headGroup.add(headband);

  [-0.185, 0.185].forEach((ex) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.044, 16), darkChassisMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(ex, 0.19, 0);
    headGroup.add(cup);

    const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.007, 8, 18), ledCyanMat);
    ledRing.rotation.y = Math.PI / 2;
    ledRing.position.set(ex + (ex > 0 ? 0.024 : -0.024), 0.19, 0);
    headGroup.add(ledRing);
  });

  // Boom microphone curve
  const micCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.185, 0.16, -0.02),
    new THREE.Vector3(-0.17, 0.12, -0.13),
    new THREE.Vector3(-0.07, 0.11, -0.18),
  ]);
  const micArm = new THREE.Mesh(new THREE.TubeGeometry(micCurve, 12, 0.007, 6, false), darkChassisMat);
  headGroup.add(micArm);
  const micTip = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), ledCyanMat);
  micTip.position.set(-0.07, 0.11, -0.18);
  headGroup.add(micTip);

  torsoGroup.add(headGroup);
  avatarGroup.add(torsoGroup);
  root.add(avatarGroup);

  registerHotspot(
    'avatar',
    avatarGroup,
    0.58,
    new THREE.Vector3(-0.22, 0.085, 0.78),
    [0.82, 1.58, 0.92],
    new THREE.Vector3(0, 0.85, -0.02),
  );

  // === 3. Dual-Monitor Ops Workstation ===
  const workstation = new THREE.Group();
  workstation.position.set(-0.28, deskY + 0.012, -0.33);

  const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.3), brushedAluminumMat);
  standBase.position.set(0, 0.0125, -0.04);
  workstation.add(standBase);

  const standMast = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.52, 16), brushedAluminumMat);
  standMast.position.set(0, 0.27, -0.14);
  workstation.add(standMast);

  const standArm = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.035, 0.04), brushedAluminumMat);
  standArm.position.set(-0.18, 0.48, -0.11);
  workstation.add(standArm);

  const mainScreenTex = createTerminalScreenTexture(
    'TACTICAL RMM · ADDS DOMAIN OPS',
    [
      'DC01.CORP   [OK] 99.98% UPTIME',
      'GPO-HARDEN  [APPLIED] 40+ PLATFORMS',
      'ACTION1     [PATCHED] 0 CRITICAL CVE',
      'ENTRA-ID    [SYNCED] MFA ENFORCED',
      'SOPHOS-UTM  [VPN] 12 TUNNELS ACTIVE',
      'ZORIN-OS    [KERNEL] 6.8 HARDENED',
    ],
    '#38bdf8',
    maxAnisotropy,
    false,
  );
  const mainMonitorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.64, 0.045), darkChassisMat);
  mainMonitorFrame.position.set(0.05, 0.56, -0.02);
  mainMonitorFrame.castShadow = !isSoftwareGl;
  workstation.add(mainMonitorFrame);

  const mainScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 0.58),
    new THREE.MeshBasicMaterial({ map: mainScreenTex }),
  );
  mainScreen.position.set(0.05, 0.56, 0.005);
  workstation.add(mainScreen);

  const vertScreenTex = createTerminalScreenTexture(
    'SPLUNK · SNORT IDS',
    [
      '08:42 FW-ALLOW 443',
      '08:43 VPN-IKEv2 OK',
      '08:44 EDR-CLEAN 0',
      '08:45 SSH-DROP EXT',
      '08:46 VLAN-20 ISOL',
      '08:47 M365-AUDIT OK',
      '08:48 VOIP-SIP 99.9%',
      '08:49 AWS-SES SENT',
    ],
    '#22c55e',
    maxAnisotropy,
    true,
  );
  const sideMonitorGroup = new THREE.Group();
  sideMonitorGroup.position.set(-0.74, 0.58, 0.09);
  sideMonitorGroup.rotation.y = 0.34;
  const sideFrame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.68, 0.04), darkChassisMat);
  sideFrame.castShadow = !isSoftwareGl;
  sideMonitorGroup.add(sideFrame);
  const sideScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.37, 0.62),
    new THREE.MeshBasicMaterial({ map: vertScreenTex }),
  );
  sideScreen.position.z = 0.022;
  sideMonitorGroup.add(sideScreen);
  workstation.add(sideMonitorGroup);

  // Mechanical keyboard & mouse positioned right beneath avatar's hands
  const kbBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.026, 0.21), darkChassisMat);
  kbBase.position.set(0.04, 0.028, 0.44);
  kbBase.rotation.x = 0.07;
  workstation.add(kbBase);

  const keyBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.57, 0.015, 0.17),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.2 }),
  );
  keyBlock.position.set(0.04, 0.044, 0.44);
  keyBlock.rotation.x = 0.07;
  workstation.add(keyBlock);

  const mouseBody = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.036, 0.045, 6, 12),
    darkChassisMat,
  );
  mouseBody.rotation.x = Math.PI / 2;
  mouseBody.scale.set(1, 1, 0.62);
  mouseBody.position.set(0.5, 0.03, 0.45);
  workstation.add(mouseBody);

  root.add(workstation);
  registerHotspot(
    'workstation',
    workstation,
    0.78,
    new THREE.Vector3(-0.28, deskY + 0.022, -0.22),
    [1.66, 0.92, 0.66],
    new THREE.Vector3(-0.1, 0.46, 0.04),
  );

  // === 4. Mini 4U Rack Server Tower ===
  const serverTower = new THREE.Group();
  serverTower.position.set(1.58, 0.07, -0.18);
  serverTower.rotation.y = -0.26;

  const rackShell = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.48, 0.84), darkChassisMat);
  rackShell.position.y = 0.74;
  rackShell.castShadow = !isSoftwareGl;
  rackShell.receiveShadow = !isSoftwareGl;
  serverTower.add(rackShell);

  [-0.36, 0.36].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.46, 0.05), brushedAluminumMat);
    rail.position.set(rx, 0.74, 0.415);
    serverTower.add(rail);
  });

  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: ventedTex,
    roughness: 0.45,
    metalness: 0.55,
  });
  const serverLeds: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i += 1) {
    const by = 0.24 + i * 0.33;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.26, 0.03), bezelMat);
    blade.position.set(0, by, 0.425);
    serverTower.add(blade);

    const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.14, 0.05), brushedAluminumMat);
    handleL.position.set(-0.31, by, 0.44);
    serverTower.add(handleL);
    const handleR = handleL.clone();
    handleR.position.x = 0.31;
    serverTower.add(handleR);

    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.018, 0.015),
      i === 1 ? ledGreenMat : ledCyanMat,
    );
    led.position.set(0.22, by + 0.07, 0.445);
    serverTower.add(led);
    serverLeds.push(led);
  }

  const rackTopTrim = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.03, 0.86), cobaltAccentMat);
  rackTopTrim.position.y = 1.495;
  serverTower.add(rackTopTrim);

  root.add(serverTower);
  registerHotspot(
    'server',
    serverTower,
    0.66,
    new THREE.Vector3(1.58, 0.085, -0.18),
    [0.9, 1.56, 0.96],
    new THREE.Vector3(0, 0.78, 0),
  );

  // === 5. Perimeter UTM Firewall Appliance ===
  const firewall = new THREE.Group();
  firewall.position.set(0.68, deskY + 0.012, -0.46);
  firewall.rotation.y = -0.25;

  const fwBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.34), cobaltAccentMat);
  fwBody.position.y = 0.055;
  fwBody.castShadow = !isSoftwareGl;
  firewall.add(fwBody);

  const fwFace = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.082, 0.02), darkChassisMat);
  fwFace.position.set(0, 0.055, 0.168);
  firewall.add(fwFace);

  const oledTex = createOledDisplayTexture(['UTM-FW ACTIVE', 'VPN 99.9% OK'], maxAnisotropy);
  const oled = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.055),
    new THREE.MeshBasicMaterial({ map: oledTex }),
  );
  oled.position.set(-0.15, 0.056, 0.181);
  firewall.add(oled);

  for (let p = 0; p < 5; p += 1) {
    const port = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.026, 0.012), brushedAluminumMat);
    port.position.set(0.0 + p * 0.048, 0.052, 0.18);
    firewall.add(port);
  }

  [-0.22, 0.22].forEach((ax) => {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.32, 10), darkChassisMat);
    ant.position.set(ax, 0.24, -0.14);
    ant.rotation.x = -0.15;
    firewall.add(ant);
  });

  root.add(firewall);
  registerHotspot(
    'firewall',
    firewall,
    0.42,
    new THREE.Vector3(0.68, deskY + 0.022, -0.46),
    [0.64, 0.44, 0.46],
    new THREE.Vector3(0, 0.2, 0),
  );

  // === 6. Lathe-Sculpted Black Coffee Mug + Steam ===
  const coffeeGroup = new THREE.Group();
  coffeeGroup.position.set(0.76, deskY + 0.012, 0.14);

  const mugProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.092, 0.0),
    new THREE.Vector2(0.102, 0.03),
    new THREE.Vector2(0.108, 0.2),
    new THREE.Vector2(0.094, 0.21),
    new THREE.Vector2(0.088, 0.18),
    new THREE.Vector2(0.084, 0.02),
    new THREE.Vector2(0.0, 0.02),
  ];
  const mugMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.22,
    metalness: 0.05,
  });
  const mugMesh = new THREE.Mesh(new THREE.LatheGeometry(mugProfile, 28), mugMat);
  mugMesh.castShadow = !isSoftwareGl;
  coffeeGroup.add(mugMesh);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.014, 10, 20, Math.PI), mugMat);
  handle.rotation.z = -Math.PI / 2;
  handle.position.set(0.1, 0.105, 0);
  coffeeGroup.add(handle);

  const coffeeLiquid = new THREE.Mesh(
    new THREE.CircleGeometry(0.09, 24),
    new THREE.MeshStandardMaterial({ color: 0x24130a, roughness: 0.12, metalness: 0.1 }),
  );
  coffeeLiquid.rotation.x = -Math.PI / 2;
  coffeeLiquid.position.y = 0.185;
  coffeeGroup.add(coffeeLiquid);

  const steamGroup = new THREE.Group();
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  });
  [-0.03, 0.028].forEach((sx, idx) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 0.22, 0),
      new THREE.Vector3(sx - 0.025, 0.31, idx === 0 ? 0.015 : -0.015),
      new THREE.Vector3(sx + 0.02, 0.4, 0),
      new THREE.Vector3(sx - 0.01, 0.49, 0.01),
    ]);
    const steamTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.006, 6, false), steamMat);
    steamGroup.add(steamTube);
  });
  coffeeGroup.add(steamGroup);

  root.add(coffeeGroup);
  registerHotspot(
    'coffee',
    coffeeGroup,
    0.24,
    new THREE.Vector3(0.76, deskY + 0.022, 0.14),
    [0.34, 0.5, 0.34],
    new THREE.Vector3(0.03, 0.24, 0),
  );

  // === 7. Potted Desk Plant ===
  const plantGroup = new THREE.Group();
  plantGroup.position.set(-1.26, deskY + 0.012, 0.18);

  const potProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.085, 0),
    new THREE.Vector2(0.115, 0.18),
    new THREE.Vector2(0.105, 0.19),
    new THREE.Vector2(0.095, 0.16),
    new THREE.Vector2(0, 0.16),
  ];
  const potMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.85, metalness: 0.02 });
  const potMesh = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 22), potMat);
  potMesh.castShadow = !isSoftwareGl;
  plantGroup.add(potMesh);

  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55, metalness: 0.04 });
  for (let l = 0; l < 6; l += 1) {
    const angle = (l / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.22, 5), leafMat);
    leaf.position.set(Math.cos(angle) * 0.045, 0.24 + (l % 2) * 0.03, Math.sin(angle) * 0.045);
    leaf.rotation.z = -Math.cos(angle) * 0.45;
    leaf.rotation.x = Math.sin(angle) * 0.45;
    plantGroup.add(leaf);
  }
  root.add(plantGroup);

  const highlightPart = (id: HeroHotspotId | null) => {
    highlightRings.forEach((ring, key) => {
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = key === id ? 0.9 : 0.0;
    });
  };

  const updateIdle = (elapsed: number) => {
    // Subtle alive typing motion for the 3D avatar
    leftArmPivot.rotation.x = Math.sin(elapsed * 7.2) * 0.045;
    rightArmPivot.rotation.x = Math.cos(elapsed * 6.8) * 0.045;
    headGroup.rotation.y = Math.sin(elapsed * 0.75) * 0.14;
    torsoGroup.rotation.x = 0.1 + Math.sin(elapsed * 1.4) * 0.018;

    steamGroup.position.y = Math.sin(elapsed * 1.8) * 0.02;
    steamGroup.rotation.y = elapsed * 0.4;
    serverLeds.forEach((led, idx) => {
      const mat = led.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.0 + 0.5 * Math.sin(elapsed * 3.0 + idx * 1.7);
    });
  };

  root.position.set(-0.2, -0.78, -0.05);

  return {
    root,
    interactables,
    highlightPart,
    updateIdle,
  };
}
