// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: ee, getPrototypeOf: p } = Object, m = globalThis, h = m.trustedTypes, g = h ? h.emptyScript : "", _ = m.reactiveElementPolyfillSupport, v = (e, t) => e, y = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? g : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, b = (e, t) => !l(e, t), x = {
	attribute: !0,
	type: String,
	converter: y,
	reflect: !1,
	useDefault: !1,
	hasChanged: b
};
Symbol.metadata ??= Symbol("metadata"), m.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var S = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = x) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? x;
	}
	static _$Ei() {
		if (this.hasOwnProperty(v("elementProperties"))) return;
		let e = p(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(v("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(v("properties"))) {
			let e = this.properties, t = [...f(e), ...ee(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? y : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? y : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? b)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[v("elementProperties")] = /* @__PURE__ */ new Map(), S[v("finalized")] = /* @__PURE__ */ new Map(), _?.({ ReactiveElement: S }), (m.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var C = globalThis, te = (e) => e, w = C.trustedTypes, ne = w ? w.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, T = "$lit$", E = `lit$${Math.random().toFixed(9).slice(2)}$`, D = "?" + E, re = `<${D}>`, O = document, k = () => O.createComment(""), A = (e) => e === null || typeof e != "object" && typeof e != "function", j = Array.isArray, ie = (e) => j(e) || typeof e?.[Symbol.iterator] == "function", M = "[ 	\n\f\r]", N = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ae = /-->/g, oe = />/g, P = RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), se = /'/g, ce = /"/g, le = /^(?:script|style|textarea|title)$/i, ue = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), F = ue(1), de = ue(2), I = Symbol.for("lit-noChange"), L = Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), R = O.createTreeWalker(O, 129);
function pe(e, t) {
	if (!j(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ne === void 0 ? t : ne.createHTML(t);
}
var me = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = N;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === N ? c[1] === "!--" ? o = ae : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = P) : (le.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = P) : o = oe : o === P ? c[0] === ">" ? (o = i ?? N, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? P : c[3] === "\"" ? ce : se) : o === ce || o === se ? o = P : o === ae || o === oe ? o = N : (o = P, i = void 0);
		let d = o === P && e[t + 1].startsWith("/>") ? " " : "";
		a += o === N ? n + re : l >= 0 ? (r.push(s), n.slice(0, l) + T + n.slice(l) + E + d) : n + E + (l === -2 ? t : d);
	}
	return [pe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, z = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = me(t, n);
		if (this.el = e.createElement(l, r), R.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = R.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(T)) {
					let t = u[o++], n = i.getAttribute(e).split(E), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ge : r[1] === "?" ? _e : r[1] === "@" ? ve : H
					}), i.removeAttribute(e);
				} else e.startsWith(E) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (le.test(i.tagName)) {
					let e = i.textContent.split(E), t = e.length - 1;
					if (t > 0) {
						i.textContent = w ? w.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], k()), R.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], k());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === D) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(E, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += E.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = O.createElement("template");
		return n.innerHTML = e, n;
	}
};
function B(e, t, n = e, r) {
	if (t === I) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = A(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = B(e, i._$AS(e, t.values), i, r)), t;
}
var he = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? O).importNode(t, !0);
		R.currentNode = r;
		let i = R.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new V(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ye(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = R.nextNode(), a++);
		}
		return R.currentNode = O, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, V = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = L, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = B(this, e, t), A(e) ? e === L || e == null || e === "" ? (this._$AH !== L && this._$AR(), this._$AH = L) : e !== this._$AH && e !== I && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ie(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== L && A(this._$AH) ? this._$AA.nextSibling.data = e : this.T(O.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = z.createElement(pe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new he(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = fe.get(e.strings);
		return t === void 0 && fe.set(e.strings, t = new z(e)), t;
	}
	k(t) {
		j(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(k()), this.O(k()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = te(e).nextSibling;
			te(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, H = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = L, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = L;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = B(this, e, t, 0), a = !A(e) || e !== this._$AH && e !== I, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = B(this, r[n + o], t, o), s === I && (s = this._$AH[o]), a ||= !A(s) || s !== this._$AH[o], s === L ? e = L : e !== L && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === L ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ge = class extends H {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === L ? void 0 : e;
	}
}, _e = class extends H {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== L);
	}
}, ve = class extends H {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = B(this, e, t, 0) ?? L) === I) return;
		let n = this._$AH, r = e === L && n !== L || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== L && (n === L || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ye = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		B(this, e);
	}
}, be = {
	M: T,
	P: E,
	A: D,
	C: 1,
	L: me,
	R: he,
	D: ie,
	V: B,
	I: V,
	H,
	N: _e,
	U: ve,
	B: ge,
	F: ye
};
(0, C.litHtmlPolyfillSupport)?.(z, V), (C.litHtmlVersions ??= []).push("3.3.3");
var xe = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new V(t.insertBefore(k(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, U = globalThis, W = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = xe(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return I;
	}
};
W._$litElement$ = !0, W.finalized = !0, U.litElementHydrateSupport?.({ LitElement: W }), (0, U.litElementPolyfillSupport)?.({ LitElement: W }), (U.litElementVersions ??= []).push("4.2.2");
// src/scheduler.ts
function Se(e) {
	return F`<svg viewBox="0 0 24 24" aria-hidden="true">
    ${e ? de`<path d="M9 2h6M12 2v3m6 2 2-2"/>` : L}
    <circle cx="12" cy="${e ? 13.5 : 12}" r="${e ? 8.5 : 9.5}"></circle>
    <path d="${e ? "M12 9v5" : "M12 6v6l4 2"}"></path>
  </svg>`;
}
var Ce = class extends W {
	static properties = {
		hass: { attribute: !1 },
		entity: { attribute: !1 },
		jobs: { state: !0 },
		mode: { state: !0 },
		power: { state: !0 },
		minutes: { state: !0 },
		busy: { state: !0 },
		error: { state: !0 }
	};
	editing;
	clock = "06:00";
	daily = !1;
	connection;
	unsubscribe;
	interval;
	generation = 0;
	connectedCallback() {
		super.connectedCallback(), this.requestUpdate();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.stop();
	}
	stop() {
		this.generation++, this.unsubscribe?.(), this.unsubscribe = void 0, this.connection = void 0, clearInterval(this.interval);
	}
	updated() {
		this.isConnected && this.hass.connection !== this.connection && this.watch();
	}
	async watch() {
		this.stop(), this.connection = this.hass.connection;
		let e = this.generation;
		this.error = "", this.jobs = void 0;
		try {
			let t = await this.connection.subscribeMessage((t) => {
				e === this.generation && (this.jobs = t, clearInterval(this.interval), t.some((e) => !e.clock) && (this.interval = window.setInterval(() => this.requestUpdate(), 1e3)));
			}, {
				type: "spire/watch",
				entity: this.entity.entity_id
			});
			e === this.generation ? this.unsubscribe = t : t();
		} catch {
			e === this.generation && (this.error = "Cannot load schedules.");
		}
	}
	supports(e) {
		return !this.entity.entity_id.startsWith("media_player.") || !!(Number(this.entity.attributes.supported_features) & (e === "on" ? 128 : 256));
	}
	open(e, t) {
		this.editing = t?.key, this.mode = e, this.clock = t?.clock || "06:00", this.daily = t?.daily || !1, this.minutes = t?.minutes || 30;
		let n = e === "Clock" ? "on" : "off";
		this.power = t?.power || (this.supports(n) ? n : n === "on" ? "off" : "on"), this.error = "", this.requestUpdate();
	}
	async change(e) {
		if (!this.busy) {
			this.busy = !0, this.error = "";
			try {
				await this.hass.callWS({
					type: "spire/change",
					entity: this.entity.entity_id,
					...e
				}), this.mode = void 0;
			} catch (e) {
				this.error = e?.message || "Could not update schedule.";
			} finally {
				this.busy = !1;
			}
		}
	}
	save(e) {
		e.preventDefault(), this.change({
			key: this.editing,
			power: this.power,
			...this.mode === "Clock" ? {
				clock: this.clock,
				daily: this.daily
			} : { minutes: this.minutes }
		});
	}
	describe(e) {
		let t = /* @__PURE__ */ new Date(e.due * 1e3), n = this.hass.config.time_zone, r = t.toLocaleTimeString([], {
			timeZone: n,
			hour: "numeric",
			minute: "2-digit"
		});
		if (e.clock) {
			let i = t.toLocaleDateString([], {
				timeZone: n,
				weekday: "short",
				month: "short",
				day: "numeric"
			});
			return `${r} · ${e.daily ? "Daily" : i}`;
		}
		let i = Math.max(0, Math.ceil(e.due - Date.now() / 1e3));
		return [
			Math.floor(i / 3600),
			Math.floor(i / 60) % 60,
			i % 60
		].map((e) => String(e).padStart(2, "0")).join(":") + " · " + r;
	}
	form() {
		let e = this.mode === "Timer";
		return F`<form @submit=${this.save}>
      <div class="row"><strong>${this.editing ? "Edit" : "New"} ${this.mode?.toLowerCase()}</strong>
        <button type="button" ?disabled=${this.busy}
          @click=${() => {
			this.mode = void 0, this.error = "";
		}}>Close</button></div>
      <div class="row">${["on", "off"].map((e) => F`
        <button type="button" aria-pressed=${e === this.power} ?disabled=${!this.supports(e)}
          @click=${() => this.power = e}>Turn ${e}</button>`)}</div>
      ${e ? F`
        <div class="row">${[
			5,
			15,
			30,
			60
		].map((e) => F`
          <button type="button" aria-pressed=${this.minutes === e}
            @click=${() => this.minutes = e}>${e === 60 ? "1 h" : e + "m"}</button>`)}</div>
        <label>Minutes <input type="number" required min="1" max="10080"
          .value=${Number.isNaN(this.minutes) ? "" : String(this.minutes)}
          @input=${(e) => this.minutes = e.target.valueAsNumber}></label>
      ` : F`
        <label>Time <input type="time" required .value=${this.clock}
          @input=${(e) => this.clock = e.target.value}></label>
        <small>Next occurrence · ${this.hass.config.time_zone}</small>
        <label>Repeat daily <input type="checkbox" .checked=${this.daily}
          @change=${(e) => this.daily = e.target.checked}></label>`}
      <button class="save" ?disabled=${this.busy || !this.supports(this.power)}>
        ${e ? this.editing ? "Restart timer" : "Start timer" : "Save schedule"}</button>
    </form>`;
	}
	render() {
		let e = this.supports("on") || this.supports("off");
		return !e && !this.jobs?.length ? L : F`
      ${this.jobs?.map((e) => F`<div class="row job">
        <button class="entry" ?disabled=${this.busy}
          @click=${() => this.open(e.clock ? "Clock" : "Timer", e)}>
          ${Se(!e.clock)}<span>Turn ${e.power}<small>${this.describe(e)}</small></span>
        </button>
        <button ?disabled=${this.busy} @click=${() => this.change({
			key: e.key,
			cancel: !0
		})}>Cancel</button>
      </div>`)}
      ${this.error ? F`<div role="alert">${this.error}
        ${this.jobs ? L : F`<button @click=${this.watch}>Retry</button>`}</div>` : L}
      ${this.mode ? this.form() : this.jobs && e ? F`<div class="row">
        ${["Clock", "Timer"].map((e) => F`
          <button ?disabled=${this.busy} @click=${() => this.open(e)}>${Se(e === "Timer")}${e}</button>`)}
      </div>` : L}`;
	}
	static styles = o`
    :host {display:grid;gap:10px;font-size:14px;min-width:0;
      --tint:color-mix(in srgb,var(--primary-color) 11%,transparent)}
    .row,label,button {display:flex;align-items:center;gap:7px;justify-content:space-between}
    button,input {color:inherit;font:inherit;cursor:pointer;border:0;border-radius:11px;
      min-height:40px;background:var(--tint);padding:0 9px;min-width:0}
    input {max-width:65%;font-size:16px;accent-color:var(--primary-color)}
    button {flex:1;justify-content:center;font-weight:550}
    button:hover {filter:brightness(.92)}
    button:disabled {opacity:.45;cursor:default}
    .save,[aria-pressed=true] {background:var(--primary-color);color:var(--text-primary-color,white)}
    .job,form {border-top:1px solid var(--divider-color);padding-top:10px}
    .job button, strong + button {background:none;padding:0;flex:0 0 auto;color:var(--secondary-text-color)}
    .job .entry {flex:1;text-align:left;justify-content:start;color:inherit;gap:10px}
    small {display:block;font-size:12px;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}
    svg {width:19px;height:19px;flex:none;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round}
    form {display:grid;gap:10px}
    [role=alert] {color:var(--error-color);overflow-wrap:anywhere}
  `;
};
customElements.get("spire-scheduler") || customElements.define("spire-scheduler", Ce);
// src/live-slider.ts
var we = class {
	host;
	value;
	error = "";
	timer;
	pending;
	inFlight = !1;
	lastValue;
	nextAt = 0;
	generation = 0;
	constructor(e) {
		this.host = e, e.addController({ hostDisconnected: () => this.cancel() });
	}
	cancel() {
		clearTimeout(this.timer), this.generation++, this.pending = void 0, this.value = this.lastValue = void 0, this.nextAt = 0, this.inFlight = !1, this.error = "", this.host.requestUpdate();
	}
	input(e, t, n) {
		this.value = e, this.error = "", this.host.requestUpdate(), n && (this.pending = {
			value: e,
			send: t,
			final: !1
		}, this.flush());
	}
	commit(e, t) {
		return this.value = e, this.pending = {
			value: e,
			send: t,
			final: !0
		}, this.flush();
	}
	async flush() {
		if (clearTimeout(this.timer), this.inFlight || !this.pending) return;
		let { value: e, send: t, final: n } = this.pending, r = this.nextAt - performance.now();
		if (!n && r > 0) {
			this.timer = setTimeout(() => void this.flush(), Math.ceil(r));
			return;
		}
		this.pending = void 0;
		let i = this.generation;
		if (this.lastValue !== e) {
			this.inFlight = !0, this.nextAt = performance.now() + 100;
			try {
				if (await t(e), i !== this.generation) return;
				this.lastValue = e, this.error = "";
			} catch (e) {
				if (i !== this.generation) return;
				this.lastValue = void 0, n && (this.error = e?.message || "Could not update device.");
			}
			this.inFlight = !1;
		}
		if (this.pending) return this.flush();
		n && (this.lastValue = this.value = void 0, this.host.requestUpdate());
	}
}, Te = {
	entity: "Entity",
	name: "Display name",
	live_dimming: "Live dimming",
	live_volume: "Live volume",
	show_state: "Show device state",
	show_now_playing: "Show track and artist",
	show_volume: "Show volume slider",
	slider: "Brightness slider position",
	show_brightness: "Show brightness slider"
}, G = (e) => ({
	name: e,
	default: !0,
	selector: { boolean: {} }
});
function Ee(e) {
	return {
		schema: [
			{
				name: "entity",
				required: !0,
				selector: { entity: e ? { filter: { domain: e } } : {} }
			},
			{
				name: "name",
				selector: { text: {} }
			},
			...e === "light" ? [G("show_brightness"), {
				name: "slider",
				default: "bottom",
				selector: { select: {
					mode: "dropdown",
					options: [{
						value: "bottom",
						label: "Bottom"
					}, {
						value: "side",
						label: "Right side"
					}]
				} }
			}] : [G("show_state")],
			...e === "media_player" ? [G("show_now_playing"), G("show_volume")] : [],
			...!e || e === "light" ? [G("live_dimming")] : [],
			...!e || e === "media_player" ? [G("live_volume")] : []
		],
		computeLabel: ({ name: e }) => Te[e],
		computeHelper: ({ name: e }) => e === "name" ? "Leave blank to use the entity name." : void 0
	};
}
function K(e, t) {
	return e.startsWith(t + ".") && e !== "light.all";
}
function q(e, t, n, r, i) {
	customElements.get(e) || (customElements.define(e, t), typeof window < "u" && (window.customCards ??= [], window.customCards.push({
		type: e,
		name: n,
		description: r,
		preview: !0,
		getEntitySuggestion: (t, n) => i && K(n, i) ? { config: {
			type: "custom:" + e,
			entity: n
		} } : null
	})));
}
// node_modules/lit-html/directive.js
var De = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Oe = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, { I: ke } = be, Ae = {}, je = (e, t = Ae) => e._$AH = t, Me = De(class extends Oe {
	constructor() {
		super(...arguments), this.key = L;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (je(e), this.key = t), n;
	}
});
// src/entities/get-domain.ts
function J(e) {
	return e.split(".")[0];
}
// src/entities/shared-controls.ts
function Y(e) {
	return e.state === "unavailable";
}
function X(e, t, n) {
	return F`
    <button
      class="toggle"
      type="button"
      role="switch"
      aria-checked=${n ? "true" : "false"}
      aria-label="Power"
      ?disabled=${Y(t)}
      @click=${() => e.callService(J(t.entity_id), n ? "turn_off" : "turn_on", {}, { entity_id: t.entity_id })}
    ></button>
  `;
}
function Ne(e) {
	let { label: t, value: n, valueText: r, min: i, disabled: a, sendValue: o, slider: s, live: c } = e, l = (e) => e.target.valueAsNumber;
	return F`
    <label class="slider">
      <span>${t}</span>
      <span>${s.value === void 0 ? r : s.value + "%"}</span>
      <input
        type="range"
        aria-label=${t}
        min=${i}
        max="100"
        .value=${String(s.value ?? n)}
        ?disabled=${a}
        @input=${(e) => s.input(l(e), o, c)}
        @pointercancel=${() => s.cancel()}
        @change=${(e) => s.commit(l(e), o)}
      />
    </label>
  `;
}
// src/entities/light.ts
function Pe(e) {
	let t = e.attributes.supported_color_modes;
	return Array.isArray(t) && t.some((e) => e !== "onoff");
}
function Fe(e) {
	let t = e.attributes.brightness;
	return typeof t == "number" ? Math.max(1, Math.round(t / 255 * 100)) : 1;
}
var Ie = (e, t, n, r) => {
	let i = t.state === "on", a = Fe(t);
	return F`
    ${X(e, t, i)}
    ${Pe(t) ? Ne({
		label: "Brightness",
		slider: r,
		live: n.live_dimming !== !1,
		value: a,
		valueText: i ? `${a}%` : "–",
		min: 1,
		disabled: Y(t),
		sendValue: (n) => e.callService("light", "turn_on", { brightness_pct: n }, { entity_id: t.entity_id })
	}) : L}
  `;
}, Z = {
	pause: 1,
	setVolume: 4,
	previousTrack: 16,
	nextTrack: 32,
	turnOn: 128,
	turnOff: 256,
	play: 16384
}, Q = {
	previous: "M19 4 L9 12 L19 20 Z M4 4 H7 V20 H4 Z",
	play: "M7 4 L20 12 L7 20 Z",
	pause: "M6 4 H10 V20 H6 Z M14 4 H18 V20 H14 Z",
	next: "M5 4 L15 12 L5 20 Z M17 4 H20 V20 H17 Z"
};
function $(e, t) {
	let n = e.attributes.supported_features;
	return typeof n == "number" && (n & t) !== 0;
}
function Le(e) {
	let { media_title: t, media_artist: n } = e.attributes;
	return !t && !n ? L : F`
    <div class="now-playing">
      ${t ? F`<div>${t}</div>` : L}
      ${n ? F`<div class="state">${n}</div>` : L}
    </div>
  `;
}
// src/entities/index.ts
var Re = {
	light: Ie,
	media_player: (e, t, n, r) => {
		let i = t.state === "off", a = Y(t), o = !i && !a, s = t.state === "playing" || t.state === "buffering", c = t.attributes.volume_level, l = (n, r = {}) => e.callService("media_player", n, r, { entity_id: t.entity_id }), u = (e, n, r, i) => $(t, n) ? F`
          <button
            class="media-button"
            type="button"
            aria-label=${e}
            ?disabled=${a}
            @click=${() => l(i)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${r}></path>
            </svg>
          </button>
        ` : L, d = $(t, o ? Z.turnOff : Z.turnOn), f = $(t, Z.previousTrack | Z.nextTrack | (s ? Z.pause : Z.play));
		return F`
    ${d ? X(e, t, o) : L}
    ${n?.show_now_playing === !1 ? L : Le(t)}
    ${!i && f ? F`
          <div class="media-buttons">
            ${u("Previous", Z.previousTrack, Q.previous, "media_previous_track")}
            ${s ? u("Pause", Z.pause, Q.pause, "media_pause") : u("Play", Z.play, Q.play, "media_play")}
            ${u("Next", Z.nextTrack, Q.next, "media_next_track")}
          </div>
        ` : L}
    ${n?.show_volume !== !1 && o && $(t, Z.setVolume) && typeof c == "number" ? Ne({
			label: "Volume",
			slider: r,
			live: n.live_volume !== !1,
			value: Math.round(c * 100),
			valueText: `${Math.round(c * 100)}%`,
			min: 0,
			disabled: a,
			sendValue: (e) => l("volume_set", { volume_level: e / 100 })
		}) : L}
  `;
	},
	switch: (e, t) => X(e, t, t.state === "on")
};
function ze(e) {
	return Re[J(e)] !== void 0;
}
var Be = (e, t, n, r) => {
	let i = Re[J(t.entity_id)];
	return i ? i(e, t, n, r) : L;
}, Ve = o`
  /* Two columns: the name and state on the left, the on/off switch on the right. */
  .content {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 16px;
    align-items: center;
    padding: 16px;
    color: var(--primary-text-color);
  }

  /* By default, each item fills its own row. .header and .toggle override this. */
  .content > * {
    grid-column: 1 / -1;
  }

  /* The name and state are a button, but look like ordinary text. */
  .content > .header {
    grid-column: 1;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
  }

  /* Puts the name and state on separate lines. */
  .header > span {
    display: block;
  }

  .name {
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  .state {
    color: var(--secondary-text-color);
  }

  /* The switch: the button is the track, and ::before draws the round knob. */
  .content > .toggle {
    grid-column: 2;
    grid-row: 1;
    width: 48px;
    height: 28px;
    padding: 3px;
    border: 1px solid var(--secondary-text-color);
    border-radius: 14px;
    background: var(--divider-color);
  }

  .toggle::before {
    content: "";
    display: block;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--secondary-text-color);
    transition: transform 150ms;
  }

  .toggle[aria-checked="true"] {
    border-color: var(--primary-color);
    background: var(--primary-color);
  }

  .toggle[aria-checked="true"]::before {
    background: var(--text-primary-color);
    transform: translateX(20px);
  }

  .slider {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px;
    font-size: 14px;
  }

  .slider input {
    grid-column: 1 / -1;
    width: 100%;
    height: 28px;
    margin: 0;
    accent-color: var(--primary-color);
  }

  .now-playing {
    overflow-wrap: anywhere;
  }

  .media-buttons {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  /* Buttons are 44px wide but can shrink on narrow cards, and stay round. */
  .media-button {
    flex: 0 1 44px;
    min-width: 0;
    aspect-ratio: 1;
    padding: 10px;
    border: none;
    border-radius: 50%;
    background: var(--divider-color);
    color: var(--primary-text-color);
  }

  /* "currentColor" gives the icon the same color as the button's text. */
  .media-button svg {
    display: block;
    fill: currentColor;
  }

  button,
  input {
    cursor: pointer;
  }

  button:disabled,
  input:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Shows which control is selected when someone uses a keyboard. */
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .message {
    padding: 16px;
    color: var(--error-color);
    overflow-wrap: anywhere;
  }
`, He = class extends W {
	slider = new we(this);
	static styles = Ve;
	static domain;
	static getConfigForm() {
		return Ee(this.domain);
	}
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 }
	};
	static getStubConfig(e, t, n) {
		let r = [...t, ...n], i = this.domain;
		return i ? { entity: r.find((e) => K(e, i)) ?? i + ".example" } : { entity: r.find(ze) ?? r[0] ?? "light.example" };
	}
	getCardSize() {
		return 3;
	}
	getGridOptions() {
		return {
			columns: 12,
			min_columns: 6,
			rows: "auto"
		};
	}
	setConfig(e) {
		if (typeof e.entity != "string" || !e.entity.includes(".")) throw Error("Set 'entity' to an entity ID, such as light.desk_lamp");
		let t = this.constructor.domain;
		if (t && !K(e.entity, t)) throw Error("Choose a " + t.replace("_", " ") + " entity.");
		(this.config?.entity !== e.entity || this.config.live_volume !== e.live_volume || this.config.live_dimming !== e.live_dimming || this.config.show_volume !== e.show_volume) && this.slider.cancel(), this.config = e;
	}
	shouldUpdate(e) {
		let t = e.get("hass");
		if (e.has("config") || !t || !this.hass || !this.config) return !0;
		let n = this.config.entity;
		return t.connection !== this.hass.connection || t.config !== this.hass.config || t.states[n] !== this.hass.states[n] || t.formatEntityState !== this.hass.formatEntityState;
	}
	openDetails(e) {
		this.dispatchEvent(new CustomEvent("hass-more-info", {
			detail: { entityId: e },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (!this.hass || !this.config) return L;
		let e = this.hass.states[this.config.entity];
		return e ? F`
      <ha-card>
        <div class="content">
          <button
            class="header"
            type="button"
            aria-haspopup="dialog"
            @click=${() => this.openDetails(e.entity_id)}
          >
            <span class="name">
              ${this.config.name?.trim() || (e.attributes.friendly_name ?? e.entity_id)}
            </span>
            ${this.config.show_state === !1 ? L : F`<span class="state">${this.hass.formatEntityState(e)}</span>`}
          </button>
          ${Be(this.hass, e, this.config, this.slider)}
          ${this.slider.error ? F`<div role="alert">${this.slider.error}</div>` : L}
          ${this.hass.config?.components.includes("spire") && this.hass.connection && /^(light|switch|fan|media_player)\./.test(e.entity_id) ? Me(e.entity_id, F`<spire-scheduler
                .hass=${this.hass} .entity=${e}></spire-scheduler>`) : L}
        </div>
      </ha-card>
    ` : F`
        <ha-card>
          <div class="message">Entity not found: ${this.config.entity}</div>
        </ha-card>
      `;
	}
}, Ue = class extends He {
	static domain = "media_player";
}, We = class extends He {
	static domain = "switch";
};
q("spire-card", He, "Spire Universal Card", "Pick any entity and automatically show its available controls."), q("spire-media-player-card", Ue, "Spire Media Player Card", "Choose a speaker or TV for playback, volume and now playing.", Ue.domain), q("spire-switch-card", We, "Spire Switch Card", "Control a switch or smart plug.", We.domain);
// src/spire-light-test.ts
var Ge = (e, t, n) => Math.min(n, Math.max(t, e));
q("spire-light-test", class extends W {
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		expanded: { state: !0 },
		white: { state: !0 },
		error: { state: !0 },
		busy: { state: !0 }
	};
	brightness = new we(this);
	draft = {};
	setConfig(e) {
		if (!/^light\.[a-z0-9_]+$/.test(e.entity) || e.entity === "light.all") throw Error("Choose one light, such as light.desk_lamp");
		this.config?.entity !== e.entity && (this.draft = {}, this.expanded = !1, this.white = void 0, this.error = ""), (this.config?.entity !== e.entity || this.config.live_dimming !== e.live_dimming || this.config.show_brightness !== e.show_brightness || this.config.slider !== e.slider) && this.brightness.cancel(), this.config = e;
	}
	static getConfigForm() {
		return Ee("light");
	}
	static getStubConfig(e, t, n) {
		return { entity: [...t, ...n].find((e) => e.startsWith("light.") && e !== "light.all") ?? "light.example" };
	}
	async send(e, t = !1) {
		if (!this.hass || !this.config || this.busy) return;
		let n = this.config.entity;
		this.brightness.cancel(), this.busy = !0, this.error = "";
		try {
			await this.hass.callService("light", t ? "turn_off" : "turn_on", e, { entity_id: n });
		} catch (e) {
			this.error = e?.message || "The light did not respond.";
		} finally {
			this.draft = {}, this.busy = !1;
		}
	}
	render() {
		if (!this.hass || !this.config) return L;
		let e = this.hass.states[this.config.entity];
		if (!e) return F`<ha-card>Unknown light: ${this.config.entity}</ha-card>`;
		let t = e.attributes, n = Array.isArray(t.supported_color_modes) ? t.supported_color_modes : [], r = n.some((e) => [
			"hs",
			"xy",
			"rgb",
			"rgbw",
			"rgbww"
		].includes(e)), i = n.includes("color_temp"), a = r || i || n.includes("brightness") || n.includes("white"), o = i && (!r || (this.white ?? t.color_mode === "color_temp")), s = e.state === "on", c = !(s || e.state === "off") || !!this.busy, l = this.config.name?.trim() || String(t.friendly_name || e.entity_id), u = Array.isArray(t.hs_color) ? t.hs_color : [32, 53], d = Number(t.min_color_temp_kelvin || 2e3), f = Number(t.max_color_temp_kelvin || 6500), ee = this.config.entity, p = (e) => this.hass.callService("light", "turn_on", { brightness_pct: e }, { entity_id: ee }), m = {
			hue: Math.round(u[0]),
			saturation: Math.round(u[1]),
			brightness: this.brightness.value ?? Ge(Math.round(Number(t.brightness ?? 255) * 100 / 255), 1, 100),
			kelvin: Ge(Number(t.color_temp_kelvin || 3e3), d, f),
			...this.draft
		}, h = s || this.brightness.value !== void 0, { hue: g, saturation: _, kelvin: v, brightness: y } = m, b = (e) => `color-mix(in srgb,#ffae58,#cce6ff ${100 * (e - d) / Math.max(1, f - d)}%)`, x = (e, t) => `hsl(${e} 100% ${100 - t / 2}%)`, S = this.draft.kelvin !== void 0 || this.draft.hue === void 0 && this.draft.saturation === void 0 && (t.color_mode === "color_temp" || !r) ? b(v) : x(g, _), C = (e, t, n, r, i) => F`
      <label class=${e}>
        ${e === "brightness" ? L : F`<span>${t}</span><output>${m[e]}${i}</output>`}
        <input type="range" aria-label=${t} min=${n} max=${r} .value=${String(m[e])}
          ?disabled=${c}
          @input=${(t) => {
			let n = t.target.valueAsNumber;
			e === "brightness" ? this.brightness.input(n, p, this.config?.live_dimming !== !1) : (this.draft[e] = n, this.requestUpdate());
		}}
          @pointercancel=${() => {
			e === "brightness" ? this.brightness.cancel() : (this.draft = {}, this.requestUpdate());
		}}
          @change=${(t) => {
			let n = t.target.valueAsNumber;
			if (e === "brightness") return this.brightness.commit(n, p);
			this.send(e === "kelvin" ? { color_temp_kelvin: n } : { hs_color: [e === "hue" ? n : g, e === "saturation" ? n : _] });
		}}>
      </label>`;
		return F`<ha-card style=${`--bulb:${S};--hue:hsl(${g} 100% 50%);--level:${h ? y : 0}%`}>
      <div class="lamp ${this.config.show_brightness !== !1 && this.config.slider === "side" ? "side" : ""} ${h ? "on" : ""}">
        <header>
          <button class="power" aria-label=${l + " power"} role="switch" aria-checked=${s}
            ?disabled=${c} @click=${() => this.send({}, s)}>
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round">
              <path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM9 20h6m-5 3h4"/>
            </svg>
          </button>
          ${r || i ? F`<button class="dot" aria-label="Light color" aria-expanded=${!!this.expanded}
            @click=${() => this.expanded = !this.expanded}></button>` : L}
        </header>
        <div class="value">${h && a ? y + "%" : this.hass.formatEntityState(e)}</div>
        <strong>${l}</strong>
        ${a && this.config.show_brightness !== !1 ? C("brightness", "Brightness", 1, 100, "%") : L}
      </div>
      ${this.expanded && (r || i) ? F`<section>
        <header><strong>${l}</strong><button @click=${() => this.expanded = !1}>Done</button></header>
        ${r && i ? F`<nav>
          <button aria-pressed=${!o} @click=${() => this.white = !1}>Color</button>
          <button aria-pressed=${o} @click=${() => this.white = !0}>White</button>
        </nav>` : L}
        ${o ? C("kelvin", "Temperature", d, f, " K") : F`
          ${C("hue", "Hue", 0, 360, "°")}${C("saturation", "Saturation", 0, 100, "%")}`}
        <div class="presets">${(o ? Array.from({ length: 6 }, (e, t) => Math.round(d + (f - d) * t / 5)) : [
			350,
			29,
			55,
			150,
			210,
			275
		]).map((e, t) => F`<button ?disabled=${c}
            aria-label=${o ? e + " K" : [
			"Rose",
			"Amber",
			"Yellow",
			"Mint",
			"Blue",
			"Violet"
		][t]}
            style=${"--sample:" + (o ? b(e) : x(e, 80))}
            @click=${() => this.send(o ? { color_temp_kelvin: e } : { hs_color: [e, 80] })}></button>`)}</div>
      </section>` : L}
      ${this.error || this.brightness.error ? F`<p role="alert">${this.error || this.brightness.error}</p>` : L}
    </ha-card>`;
	}
	static styles = o`
    ha-card{display:block;overflow:hidden;border-radius:20px;color:var(--primary-text-color);--well:color-mix(in srgb,currentColor 9%,transparent)}
    .lamp,section{position:relative;padding:16px}
    .lamp{box-sizing:border-box;min-height:184px;overflow:hidden}
    .on{background:radial-gradient(ellipse at var(--level) 105%,color-mix(in srgb,var(--bulb) 38%,transparent),transparent 70%)}
    .side{padding-right:44px}
    .side.on{background:radial-gradient(ellipse at 105% calc(100% - var(--level)),color-mix(in srgb,var(--bulb) 38%,transparent),transparent 65%)}
    header,nav,.presets,label{display:flex;align-items:center;justify-content:space-between}
    button,input{cursor:pointer}
    button{border:none;background:none;font:inherit;color:inherit;min-height:44px;display:grid;place-items:center}
    button:disabled,input:disabled{opacity:.55;cursor:default}
    .power,.dot{width:44px;border-radius:50%}
    .power{background:var(--well);border:1px solid currentColor}
    .on .power{color:var(--bulb);background:#22252b;box-shadow:0 0 15px color-mix(in srgb,var(--bulb) 35%,transparent)}
    .dot:before,.presets button:before{content:"";width:26px;height:26px;border-radius:50%;background:var(--sample,var(--bulb));box-shadow:0 0 0 1px #888}
    .dot:before{border:3px solid var(--card-background-color,#222)}
    .value{font:300 36px/48px system-ui;margin-top:7px;overflow-wrap:anywhere}
    strong{overflow-wrap:anywhere}
    section{border-top:1px solid var(--divider-color);font-size:14px}
    nav{background:var(--well);border-radius:14px;padding:3px}
    nav button,.presets button{flex:1;min-width:0}
    [aria-pressed=true]{background:var(--card-background-color);border-radius:12px}
    label{flex-wrap:wrap;margin:14px 0}
    input{width:100%;margin:0;appearance:none;height:40px;accent-color:var(--bulb);background:var(--track) center/100% 16px no-repeat}
    .hue{--track:linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)}
    .saturation{--track:linear-gradient(90deg,white,var(--hue))}
    .kelvin{--track:linear-gradient(90deg,#ffae58,#cce6ff)}
    .brightness{position:absolute;bottom:0;left:0;right:0;margin:0}
    .brightness input{height:44px;--track:linear-gradient(to right,var(--bulb) var(--level),var(--well) var(--level));background-size:100% 6px;background-position:bottom}
    .side .brightness{top:0;left:auto;width:44px}
    .side input{writing-mode:vertical-lr;direction:rtl;height:100%;--track:linear-gradient(to top,var(--bulb) var(--level),var(--well) var(--level));background-size:6px 100%;background-position:right}
    input::-webkit-slider-thumb{appearance:none;width:22px;height:22px;border-radius:50%;border:3px solid white;background:var(--bulb);box-shadow:0 1px 5px #0008}
    .brightness input::-webkit-slider-thumb{opacity:0}
    .brightness input::-moz-range-thumb{opacity:0}
    p{color:var(--error-color);padding:12px}
  `;
}, "Spire Light Card", "Control brightness, color and white temperature for one light.", "light");
