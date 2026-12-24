// MALLA: los datos del plan coinciden con el Programa Curricular de Ingeniería Química (PDF de la Facultad de Minas, 2026-2)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { json } from './apoyo.mjs';

const datos = () => ({
  asignaturas: json('src/data/malla/asignaturas.json').asignaturas,
  plan: json('src/data/malla/plan.json').semestres,
  ...json('src/data/malla/componentes.json'),
});
const suma = (lista, campo) => lista.reduce((s, x) => s + x[campo], 0);
const CREDITOS_SEMESTRE = [16, 18, 16, 17, 17, 18, 19, 18, 18, 18];
// Copiado del PDF: agrupación → [exigidos, obligatorios, optativos]
const AGRUPACIONES = {'matematicas-probabilidad-estadistica':[31,27,4],'fisica':[12,4,8],'quimica':[9,6,3],'laboratorio-quimica':[2,0,2],'herramientas-informatica':[3,3,0],'optativas-fundamentacion':[3,0,3],'herramientas-basicas-iq':[8,8,0],'termodinamica':[11,11,0],'operaciones-unitarias-diseno':[32,32,0],'proyectos-ingenieria':[10,10,0],'optativas-disciplinares':[9,0,9],'optativas-administracion':[3,0,3],'trabajo-grado':[6,6,0],'libre':[36,0,36]};
// Cotejados con las tablas del PDF
const REQUISITOS = {'3006802':[],'3006817':[],'3006825':[],'3006827':[],'3006828':['1000034-M'],'3006829':[],'3006852':[],'3006854':['1000020-M'],'3006871':['1000019-M'],'3006882':['1000018-M','3006905'],'3006905':['1000007-M'],'3006906':['1000004-M'],'3006907':['1000005-M','1000003-M'],'3007309':['3006829'],'3007324':['1000003-M'],'3007421':['3006829'],'3007423':[],'3007440':[],'3007441':[],'3007444':[],'3007811':['3010478'],'3007814':['1000007-M','3010478'],'3007816':['3007817'],'3007817':[],'3007820':[],'3007821':[],'3007822':[],'3009352':['1000007-M'],'3009596':['3010478'],'3009951':['1000004-M'],'3010407':['3010408'],'3010408':['3010511'],'3010425':['3010511'],'3010430':['3010478'],'3010435':['1000003-M'],'3010439':['3010407'],'3010462':['3007822'],'3010463':['3010478'],'3010471':['3007822'],'3010472':['3007822'],'3010474':['3010478'],'3010477':[],'3010478':['1000019-M'],'3010485':['1000034-M'],'3010511':[],'3010514':['3010530','3010463'],'3010515':[],'3010530':['3010478'],'3010535':['3010439'],'3010537':['3010407'],'3010651':['1000005-M'],'3010652':['3007820','3007821','3007822','3009352','3007816'],'3010668':['3010407'],'3010669':['3010407'],'3010674':['3010407'],'3010686':[],'3011012':[],'3011183':['3010478','3007811'],'1000008-M':[],'1000004-M':[],'1000003-M':['1000008-M'],'1000005-M':['1000004-M'],'1000006-M':['1000005-M'],'1000007-M':['1000005-M','1000003-M'],'1000019-M':['1000004-M','1000008-M'],'1000017-M':['1000019-M','1000005-M'],'1000018-M':['1000020-M'],'1000020-M':['1000017-M','1000007-M'],'1000034-M':['3006829'],'1000035-M':[],'1000009-M':[]};
const CORREQUISITOS = {'3006825':['3006829'],'3006827':['3006828'],'3006852':['1000018-M'],'3007423':['3007421'],'3007817':['3009352'],'3007820':['3009352','3007814'],'3007821':['3009352','3007814'],'3007822':['3009352'],'3010477':['3009352'],'3010515':['3009352'],'3011183':['3010530','3010485'],'1000035-M':['1000034-M']};
const ordenado = (pares) => Object.fromEntries(pares.map(([k, v]) => [k, [...v].sort()]).sort());

test('plan: 175 créditos en 10 semestres, con las sumas del PDF', () => {
  const { plan } = datos();
  assert.deepEqual(plan.map((s) => s.creditos), CREDITOS_SEMESTRE);
  assert.equal(suma(plan, 'creditos'), 175);
});

test('plan: los créditos de cada semestre cuadran con sus materias', () => {
  const { plan, asignaturas } = datos();
  const porCodigo = new Map(asignaturas.map((a) => [a.codigo, a]));
  for (const s of plan) {
    const total = s.items.reduce((t, i) => t + (i.tipo === 'bolsa' ? i.creditos : porCodigo.get(i.codigo).creditos), 0);
    assert.equal(total, s.creditos, `semestre ${s.semestre}`);
    for (const i of s.items) if (i.tipo === 'asignatura') assert.equal(porCodigo.get(i.codigo).semestre, s.semestre, i.codigo);
  }
});

test('componentes: 60 fundamentación, 79 disciplinar y 36 libre elección', () => {
  const { componentes, agrupaciones } = datos();
  assert.deepEqual(componentes.map((c) => c.id), ['fundamentacion', 'disciplinar', 'libre']);
  assert.deepEqual(Object.fromEntries(agrupaciones.map((a) => [a.id, [a.exigidos, a.obligatorios, a.optativos]])), AGRUPACIONES);
  assert.deepEqual(componentes.map((c) => suma(agrupaciones.filter((a) => a.componente === c.id), 'exigidos')), [60, 79, 36]);
});

test('asignaturas: códigos únicos, agrupación válida y obligatorias que suman lo exigido', () => {
  const { asignaturas, agrupaciones } = datos();
  assert.equal(new Set(asignaturas.map((a) => a.codigo)).size, asignaturas.length);
  for (const a of asignaturas) {
    assert.match(a.codigo, /^\d{7}(-M)?$/);
    assert.ok(a.nombre.length > 4 && a.creditos > 0, a.codigo);
    assert.ok(agrupaciones.some((g) => g.id === a.agrupacion), `${a.codigo}: ${a.agrupacion}`);
  }
  for (const g of agrupaciones) assert.equal(suma(asignaturas.filter((a) => a.obligatoria && a.agrupacion === g.id), 'creditos'), g.obligatorios, g.id);
});

test('prerrequisitos y correquisitos: iguales al PDF, uno por uno', () => {
  const { asignaturas } = datos();
  assert.deepEqual(ordenado(asignaturas.map((a) => [a.codigo, a.prerrequisitos])), ordenado(Object.entries(REQUISITOS)));
  assert.deepEqual(ordenado(asignaturas.filter((a) => a.correquisitos).map((a) => [a.codigo, a.correquisitos])), ordenado(Object.entries(CORREQUISITOS)));
});

test('prerrequisitos: sin ciclos y siempre de un semestre anterior', () => {
  const { asignaturas } = datos();
  const porCodigo = new Map(asignaturas.map((a) => [a.codigo, a]));
  for (const a of asignaturas.filter((x) => x.semestre && x.obligatoria)) for (const p of a.prerrequisitos) assert.ok(porCodigo.get(p).semestre < a.semestre, `${p} → ${a.codigo}`);
  const visitar = (codigo, camino) => { assert.ok(!camino.includes(codigo), `ciclo ${camino} ${codigo}`); porCodigo.get(codigo).prerrequisitos.forEach((p) => visitar(p, [...camino, codigo])); };
  asignaturas.forEach((a) => visitar(a.codigo, []));
});

test('requisitos de avance: los porcentajes del PDF', () => {
  const avance = Object.fromEntries(datos().asignaturas.filter((a) => a.requisitosAvance).map((a) => [a.codigo, a.requisitosAvance.map((r) => `${r.porcentaje} ${r.componente}`).sort()]));
  assert.deepEqual(avance, {'3007440':['100 fundamentacion','80 disciplinar'],'3007441':['100 fundamentacion','80 disciplinar'],'3010407':['20 disciplinar'],'3010408':['40 fundamentacion'],'3010439':['100 fundamentacion','70 disciplinar'],'3010686':['100 fundamentacion','80 disciplinar']});
});

test('trabajo de grado: también se cumple con práctica o posgrado', () => {
  for (const codigo of ['3007440', '3010686', '3007441']) assert.equal(datos().asignaturas.find((a) => a.codigo === codigo)?.agrupacion, 'trabajo-grado', codigo);
});
