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
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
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
}, ee = (e, t) => !l(e, t), x = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: ee
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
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
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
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
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ee)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[y("elementProperties")] = /* @__PURE__ */ new Map(), S[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: S }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var C = globalThis, w = (e) => e, T = C.trustedTypes, E = T ? T.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, D = "$lit$", O = `lit$${Math.random().toFixed(9).slice(2)}$`, te = "?" + O, ne = `<${te}>`, k = document, A = () => k.createComment(""), j = (e) => e === null || typeof e != "object" && typeof e != "function", re = Array.isArray, ie = (e) => re(e) || typeof e?.[Symbol.iterator] == "function", ae = "[ 	\n\f\r]", M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oe = /-->/g, se = />/g, N = RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ce = /'/g, le = /"/g, ue = /^(?:script|style|textarea|title)$/i, de = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), P = de(1), fe = de(2), F = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), pe = /* @__PURE__ */ new WeakMap(), L = k.createTreeWalker(k, 129);
function me(e, t) {
	if (!re(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return E === void 0 ? t : E.createHTML(t);
}
var he = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = M;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === M ? c[1] === "!--" ? o = oe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = N) : (ue.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = N) : o = se : o === N ? c[0] === ">" ? (o = i ?? M, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? N : c[3] === "\"" ? le : ce) : o === le || o === ce ? o = N : o === oe || o === se ? o = M : (o = N, i = void 0);
		let d = o === N && e[t + 1].startsWith("/>") ? " " : "";
		a += o === M ? n + ne : l >= 0 ? (r.push(s), n.slice(0, l) + D + n.slice(l) + O + d) : n + O + (l === -2 ? t : d);
	}
	return [me(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ge = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = he(t, n);
		if (this.el = e.createElement(l, r), L.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = L.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(D)) {
					let t = u[o++], n = i.getAttribute(e).split(O), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ve : r[1] === "?" ? ye : r[1] === "@" ? be : B
					}), i.removeAttribute(e);
				} else e.startsWith(O) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ue.test(i.tagName)) {
					let e = i.textContent.split(O), t = e.length - 1;
					if (t > 0) {
						i.textContent = T ? T.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], A()), L.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], A());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === te) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(O, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += O.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = k.createElement("template");
		return n.innerHTML = e, n;
	}
};
function R(e, t, n = e, r) {
	if (t === F) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = j(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = R(e, i._$AS(e, t.values), i, r)), t;
}
var _e = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? k).importNode(t, !0);
		L.currentNode = r;
		let i = L.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new z(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new xe(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = L.nextNode(), a++);
		}
		return L.currentNode = k, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, z = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = R(this, e, t), j(e) ? e === I || e == null || e === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : e !== this._$AH && e !== F && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ie(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== I && j(this._$AH) ? this._$AA.nextSibling.data = e : this.T(k.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ge.createElement(me(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new _e(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = pe.get(e.strings);
		return t === void 0 && pe.set(e.strings, t = new ge(e)), t;
	}
	k(t) {
		re(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(A()), this.O(A()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = w(e).nextSibling;
			w(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, B = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = I, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = I;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = R(this, e, t, 0), a = !j(e) || e !== this._$AH && e !== F, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = R(this, r[n + o], t, o), s === F && (s = this._$AH[o]), a ||= !j(s) || s !== this._$AH[o], s === I ? e = I : e !== I && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ve = class extends B {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === I ? void 0 : e;
	}
}, ye = class extends B {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== I);
	}
}, be = class extends B {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = R(this, e, t, 0) ?? I) === F) return;
		let n = this._$AH, r = e === I && n !== I || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== I && (n === I || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, xe = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		R(this, e);
	}
}, Se = {
	M: D,
	P: O,
	A: te,
	C: 1,
	L: he,
	R: _e,
	D: ie,
	V: R,
	I: z,
	H: B,
	N: ye,
	U: be,
	B: ve,
	F: xe
};
(0, C.litHtmlPolyfillSupport)?.(ge, z), (C.litHtmlVersions ??= []).push("3.3.3");
var Ce = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new z(t.insertBefore(A(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, we = globalThis, V = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ce(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return F;
	}
};
V._$litElement$ = !0, V.finalized = !0, we.litElementHydrateSupport?.({ LitElement: V }), (0, we.litElementPolyfillSupport)?.({ LitElement: V }), (we.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var Te = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Ee = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), De = class {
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
}, { I: Oe } = Se, ke = (e) => e, Ae = () => document.createComment(""), H = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new Oe(r.insertBefore(Ae(), i), r.insertBefore(Ae(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = ke(e).nextSibling;
				ke(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, U = (e, t, n = e) => (e._$AI(t, n), e), je = {}, Me = (e, t = je) => e._$AH = t, Ne = (e) => e._$AH, Pe = (e) => {
	e._$AR(), e._$AA.remove();
}, Fe = Ee(class extends De {
	constructor() {
		super(...arguments), this.key = I;
	}
	render(e, t) {
		return this.key = e, t;
	}
	update(e, [t, n]) {
		return t !== this.key && (Me(e), this.key = t), n;
	}
});
// src/scheduler.ts
function Ie(e) {
	return P`<svg viewBox="0 0 24 24" aria-hidden="true">
    ${e ? fe`<path d="M9 2h6M12 2v3m6 2 2-2"/>` : I}
    <circle cx="12" cy="${e ? 13.5 : 12}" r="${e ? 8.5 : 9.5}"></circle>
    <path d="${e ? "M12 9v5" : "M12 6v6l4 2"}"></path>
  </svg>`;
}
var Le = class extends V {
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
		return P`<form @submit=${this.save}>
      <div class="row"><strong>${this.editing ? "Edit" : "New"} ${this.mode?.toLowerCase()}</strong>
        <button type="button" ?disabled=${this.busy}
          @click=${() => {
			this.mode = void 0, this.error = "";
		}}>Close</button></div>
      <div class="row">${["on", "off"].map((e) => P`
        <button type="button" aria-pressed=${e === this.power} ?disabled=${!this.supports(e)}
          @click=${() => this.power = e}>Turn ${e}</button>`)}</div>
      ${e ? P`
        <div class="row">${[
			5,
			15,
			30,
			60
		].map((e) => P`
          <button type="button" aria-pressed=${this.minutes === e}
            @click=${() => this.minutes = e}>${e === 60 ? "1 h" : e + "m"}</button>`)}</div>
        <label>Minutes <input type="number" required min="1" max="10080"
          .value=${Number.isNaN(this.minutes) ? "" : String(this.minutes)}
          @input=${(e) => this.minutes = e.target.valueAsNumber}></label>
      ` : P`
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
		return !e && !this.jobs?.length ? I : P`
      ${this.jobs?.map((e) => P`<div class="row job">
        <button class="entry" ?disabled=${this.busy}
          @click=${() => this.open(e.clock ? "Clock" : "Timer", e)}>
          ${Ie(!e.clock)}<span>Turn ${e.power}<small>${this.describe(e)}</small></span>
        </button>
        <button ?disabled=${this.busy} @click=${() => this.change({
			key: e.key,
			cancel: !0
		})}>Cancel</button>
      </div>`)}
      ${this.error ? P`<div role="alert">${this.error}
        ${this.jobs ? I : P`<button @click=${this.watch}>Retry</button>`}</div>` : I}
      ${this.mode ? this.form() : this.jobs && e ? P`<div class="row">
        ${["Clock", "Timer"].map((e) => P`
          <button ?disabled=${this.busy} @click=${() => this.open(e)}>${Ie(e === "Timer")}${e}</button>`)}
      </div>` : I}`;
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
customElements.get("spire-scheduler") || customElements.define("spire-scheduler", Le);
// src/timer.ts
function Re(e, t, n) {
	return !t || !/^(light|switch|fan|media_player)\./.test(t.entity_id) ? I : n.timer !== !1 && e.config?.components.includes("spire") && e.connection ? Fe(t.entity_id, P`<spire-scheduler .hass=${e} .entity=${t}></spire-scheduler>`) : !n.timer || t.entity_id.startsWith("media_player.") && !(Number(t.attributes.supported_features) & 256) ? I : Fe(t.entity_id, P`<spire-countdown .hass=${e} .entity=${t}></spire-countdown>`);
}
var ze = class extends V {
	static properties = {
		hass: { attribute: !1 },
		entity: { attribute: !1 },
		due: { state: !0 },
		error: { state: !0 }
	};
	interval;
	stop() {
		window.clearInterval(this.interval), this.due = void 0;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.stop();
	}
	start(e) {
		e.preventDefault(), this.stop();
		let t = Number(new FormData(e.currentTarget).get("minutes"));
		if (!(t >= 1 && t <= 1440)) return;
		this.error = "";
		let n = this.entity.entity_id;
		this.due = Date.now() + t * 6e4, this.interval = window.setInterval(() => {
			if (!this.due || Date.now() < this.due) {
				this.requestUpdate();
				return;
			}
			let e = Date.now() - this.due;
			this.stop(), e > 6e4 ? this.error = "Timer missed while this dashboard was asleep." : this.isConnected && this.entity.entity_id === n && this.hass.callService(n.split(".")[0], "turn_off", {}, { entity_id: n }).catch(() => this.error = "Could not turn off the device.");
		}, 1e3);
	}
	render() {
		let e = Math.max(0, Math.ceil(((this.due ?? 0) - Date.now()) / 1e3));
		return P`<small>Dashboard timer · Keep this card open and awake.</small>
      ${this.due ? P`<div>Off in ${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}
        <button @click=${this.stop}>Cancel</button></div>` : P`<form @submit=${this.start}><label>Off in <input type="number" name="minutes"
          min="1" max="1440" value="15" required> min</label><button>Start timer</button></form>`}
      ${this.error ? P`<small role="alert">${this.error}</small>` : I}`;
	}
	static styles = o`
    :host{display:block;font-size:14px}
    small{color:var(--secondary-text-color)}
    form,div{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:6px}
    button,input{color:inherit;background:color-mix(in srgb,var(--primary-color) 14%,transparent);
      font:inherit;border:none;border-radius:10px;padding:10px}
    input{width:4em}button{cursor:pointer}
  `;
};
customElements.get("spire-countdown") || customElements.define("spire-countdown", ze);
// src/experience.ts
function W(e) {
	let t = Number(e.transition);
	return t > 0 ? { transition: Math.min(t, 10) } : {};
}
function Be(e) {
	let t = e.accent;
	return (Array.isArray(t) && t.length === 3 && t.every(Number.isFinite) ? "--primary-color:rgb(" + t.join(" ") + ");" : "") + "--round:" + Number(e.radius ?? 18) + "px;--opacity:" + (100 - Number(e.transparency ?? 0)) + "%;";
}
function Ve(e, t) {
	if (!e.show_changed || !t?.last_changed) return I;
	let n = new Date(t.last_changed);
	return Number.isFinite(+n) ? P`<small class="stamp">Changed ${n.toLocaleString([], {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	})}</small>` : I;
}
function G(e) {
	e.haptics && typeof navigator < "u" && navigator.vibrate?.(15);
}
function He(e, t, n, r = !1) {
	let i = n?.trim() || void 0;
	if (!i && !t) return I;
	let a = e.themes?.darkMode ? "dark" : "";
	return P`<ha-state-icon class="backdrop ${r ? "active" : ""} ${a}" aria-hidden="true"
    .hass=${e} .stateObj=${t} .icon=${i}></ha-state-icon>`;
}
var Ue = o`
  ha-card{display:block;overflow:hidden;position:relative;isolation:isolate;border-radius:var(--round);
    background:color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#fff)) var(--opacity),transparent)}
  .stamp{display:block;font-size:12px;color:var(--secondary-text-color);font-weight:400;margin-top:4px}
  .gesture{touch-action:manipulation;user-select:none;-webkit-touch-callout:none;cursor:pointer}
  .gesture:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  [role=alert]{color:var(--error-color);font-size:14px}
  /* The background icon. "z-index:-1" puts it behind the text, and a negative
     "right" pushes it past the card's edge, where the card cuts it off.
     "top" centers it on short cards. min() stops it at 80px, so it stays near
     the top instead of sliding down when a card grows taller. */
  .backdrop{position:absolute;z-index:-1;right:-28px;top:min(50%,80px);transform:translateY(-50%);display:block;
    width:150px;height:150px;--mdc-icon-size:150px;color:var(--secondary-text-color);opacity:.08;
    pointer-events:none;transition:color .3s,opacity .3s}
  .backdrop.active{color:#000;opacity:.12}
  .backdrop.active.dark{opacity:.4}
  .compact .backdrop{width:100px;height:100px;--mdc-icon-size:100px;right:-16px;top:min(50%,54px)}
`, We = class {
	host;
	holdTimer;
	tapTimer;
	skip = !1;
	origin;
	error = "";
	constructor(e) {
		this.host = e, e.addController({ hostDisconnected: () => this.cancel() });
	}
	cancel() {
		clearTimeout(this.holdTimer), clearTimeout(this.tapTimer), this.origin = void 0, this.tapTimer = void 0, this.error = "";
	}
	button(e, t, n, r, i) {
		let a = n?.entity_id, o = a?.split(".")[0], s = e.double_tap ?? "none", c = async (r) => {
			if (r && r !== "none") {
				this.error = "";
				try {
					if (r === "expand" && i) return i();
					if (!a || !n) return;
					if (r === "details") {
						this.host.dispatchEvent(new CustomEvent("hass-more-info", {
							detail: { entityId: a },
							bubbles: !0,
							composed: !0
						}));
						return;
					}
					if (["unavailable", "unknown"].includes(n.state)) return;
					let s = { entity_id: a };
					r === "full" && o === "light" ? await t.callService("light", "turn_on", {
						brightness_pct: 100,
						...W(e)
					}, s) : r === "play" && o === "media_player" ? await t.callService(o, "media_play_pause", {}, s) : r === "toggle" && o && [
						"switch",
						"light",
						"fan",
						"media_player"
					].includes(o) ? await t.callService(o, n.state === "off" ? "turn_on" : "turn_off", o === "light" ? W(e) : {}, s) : this.error = "This shortcut is unavailable for this entity.";
				} catch (e) {
					this.error = e.message || "Action failed.";
				} finally {
					this.host.requestUpdate();
				}
			}
		};
		return P`<button type="button" class="header gesture"
      @pointerdown=${(t) => {
			t.button === 0 && (this.skip = !1, this.origin = [t.clientX, t.clientY], clearTimeout(this.holdTimer), e.hold && e.hold !== "none" && (this.holdTimer = setTimeout(() => {
				this.skip = !0, clearTimeout(this.tapTimer), this.tapTimer = void 0, c(e.hold);
			}, 550)));
		}}
      @pointermove=${(e) => {
			this.origin && Math.hypot(e.clientX - this.origin[0], e.clientY - this.origin[1]) > 10 && (this.skip = !0, clearTimeout(this.holdTimer));
		}}
      @pointerleave=${() => clearTimeout(this.holdTimer)}
      @pointercancel=${() => this.cancel()}
      @pointerup=${() => {
			this.origin = void 0, clearTimeout(this.holdTimer);
		}}
      @contextmenu=${(t) => {
			e.hold && e.hold !== "none" && t.preventDefault();
		}}
      @click=${(t) => {
			if (this.skip && t.detail) return;
			let n = () => void c(e.tap ?? (i ? "expand" : "details"));
			if (s === "none" || !t.detail) return n();
			this.tapTimer ? (clearTimeout(this.tapTimer), this.tapTimer = void 0, c(s)) : this.tapTimer = setTimeout(() => {
				this.tapTimer = void 0, n();
			}, 300);
		}}>
      ${r}${Ve(e, n)}
    </button>${this.error ? P`<div role="alert">${this.error}</div>` : I}`;
	}
}, Ge = class {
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
}, Ke = {
	entity: "Entity",
	name: "Display name",
	live_dimming: "Live dimming",
	live_volume: "Live volume",
	show_state: "Show device state",
	show_now_playing: "Show track and artist",
	show_volume: "Show volume slider",
	slider: "Brightness slider position",
	show_brightness: "Show brightness slider"
}, K = (e) => ({
	name: e,
	default: !0,
	selector: { boolean: {} }
});
function qe(e) {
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
			...e === "light" ? [K("show_brightness"), {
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
			}] : [K("show_state")],
			...e === "media_player" ? [K("show_now_playing"), K("show_volume")] : [],
			...!e || e === "light" ? [K("live_dimming")] : [],
			...!e || e === "media_player" ? [K("live_volume")] : [],
			...!e || e === "light" ? [Y("dynamic_background", "Light color background", !0), Z("transition", "Power fade (seconds)", 10, 0, .5)] : [],
			...e === "light" ? [Y("live_color", "Live color and temperature", !0)] : [],
			...!e || e === "media_player" ? [
				Y("show_artwork", "Album artwork", !0),
				Y("show_progress", "Playback progress", !0),
				Y("collapse_volume", "Collapse volume slider"),
				Y("sources", "Source selector", !0),
				Ye("favorite_apps", "Favorite sources or apps (comma-separated names)"),
				X("remote", "Directional remote", "remote"),
				Ye("commands", "Remote commands (up, down, left, right, OK, back, home)")
			] : [],
			...Xe(e)
		],
		computeLabel: ({ name: e, label: t }) => t ?? Ke[e],
		computeHelper: ({ name: t }) => t === "icon" ? "Shown large and faint behind the card. Clear it to use the " + (e === "light" ? "light" : "entity") + "’s own icon." : t === "name" ? "Leave blank to use the entity name." : t === "timer" ? "Without the Spire integration, keep this card open for timers." : t === "commands" ? "Defaults to Android TV commands. Leave blank for Android TV." : t === "favorite_apps" ? "Use the exact names in the player’s source list." : void 0
	};
}
function Je(e, t) {
	return e.startsWith(t + ".") && e !== "light.all";
}
function q(e, t, n, r, i) {
	customElements.get(e) || (customElements.define(e, t), typeof window < "u" && (window.customCards ??= [], window.customCards.push({
		type: e,
		name: n,
		description: r,
		preview: !0,
		getEntitySuggestion: (t, n) => i && Je(n, i) ? { config: {
			type: "custom:" + e,
			entity: n
		} } : null
	})));
}
function J(e, t, n, r) {
	return {
		name: e,
		label: t,
		default: n,
		selector: { select: {
			mode: "dropdown",
			options: r.map(([e, t]) => ({
				value: e,
				label: t
			}))
		} }
	};
}
var Y = (e, t, n = !1) => ({
	name: e,
	label: t,
	default: n,
	selector: { boolean: {} }
}), X = (e, t, n) => ({
	name: e,
	label: t,
	selector: { entity: { filter: { domain: n } } }
}), Ye = (e, t) => ({
	name: e,
	label: t,
	selector: { text: {} }
}), Z = (e, t, n, r, i = 1) => ({
	name: e,
	label: t,
	default: r,
	selector: { number: {
		min: 0,
		max: n,
		step: i,
		mode: "slider"
	} }
});
function Xe(e) {
	let t = [["details", "More info"], ["none", "Do nothing"]];
	return e === "room" ? t.unshift(["expand", "Expand or collapse"]) : t.push(["toggle", "Toggle power"]), e && e !== "light" || t.push(["full", "Full brightness"]), e && e !== "media_player" || t.push(["play", "Play or pause"]), [
		J("layout", "Layout", "standard", [
			["compact", "Compact"],
			["standard", "Standard"],
			["expanded", "Expanded"]
		]),
		{
			name: "icon",
			label: "Background icon",
			selector: { icon: {} },
			...e === "light" ? { context: { icon_entity: "entity" } } : {}
		},
		{
			name: "accent",
			label: "Accent color",
			selector: { color_rgb: {} }
		},
		Z("radius", "Corner radius (px)", 40, 18),
		Z("transparency", "Background transparency (%)", 100, 0),
		Y("show_changed", "Show last change"),
		Y("haptics", "Haptic feedback"),
		Y("timer", "Show countdown timer"),
		J("tap", "Tap name", e === "room" ? "expand" : "details", t),
		J("double_tap", "Double-tap name", e === "light" ? "full" : "none", t),
		J("hold", "Hold name", "none", t)
	];
}
// src/entities/get-domain.ts
function Ze(e) {
	return e.split(".")[0];
}
// src/entities/shared-controls.ts
function Qe(e) {
	return e.state === "unavailable";
}
function $e(e, t, n, r = {}) {
	return P`
    <button
      class="toggle"
      type="button"
      role="switch"
      aria-checked=${n ? "true" : "false"}
      aria-label="Power"
      ?disabled=${Qe(t)}
      @click=${() => e.callService(Ze(t.entity_id), n ? "turn_off" : "turn_on", r, { entity_id: t.entity_id })}
    ></button>
  `;
}
function et(e) {
	let { label: t, value: n, valueText: r, min: i, disabled: a, sendValue: o, slider: s, live: c } = e, l = (e) => e.target.valueAsNumber;
	return P`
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
function tt(e) {
	let t = e.attributes.supported_color_modes;
	return Array.isArray(t) && t.some((e) => e !== "onoff");
}
function nt(e) {
	let t = e.attributes.brightness;
	return typeof t == "number" ? Math.max(1, Math.round(t / 255 * 100)) : 1;
}
var rt = (e, t, n, r) => {
	let i = t.state === "on", a = nt(t);
	return P`
    ${$e(e, t, i, W(n))}
    ${tt(t) ? et({
		label: "Brightness",
		slider: r,
		live: n.live_dimming !== !1,
		value: a,
		valueText: i ? `${a}%` : "–",
		min: 1,
		disabled: Qe(t),
		sendValue: (n) => e.callService("light", "turn_on", { brightness_pct: n }, { entity_id: t.entity_id })
	}) : I}
  `;
}, it = (e) => {
	let t = Math.floor(e);
	return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}, at = class extends V {
	static properties = {
		hass: { attribute: !1 },
		entity: { attribute: !1 },
		config: { attribute: !1 },
		seek: { state: !0 },
		error: { state: !0 }
	};
	interval;
	disconnectedCallback() {
		super.disconnectedCallback(), this.stop();
	}
	connectedCallback() {
		super.connectedCallback(), this.requestUpdate();
	}
	stop() {
		window.clearInterval(this.interval), this.interval = void 0;
	}
	updated() {
		this.isConnected && this.entity.state === "playing" && this.config.show_progress !== !1 && Number(this.entity.attributes.media_duration) > 0 ? this.interval ??= window.setInterval(() => this.requestUpdate(), 1e3) : this.stop();
	}
	async send(e, t) {
		let n = e === "send_command", r = n ? this.config.remote : this.entity.entity_id;
		if (r) {
			this.error = "";
			try {
				await this.hass.callService(n ? "remote" : "media_player", e, t, { entity_id: r });
			} catch (e) {
				this.error = e.message || "Media command failed.";
			}
		}
	}
	render() {
		let e = this.entity.attributes, t = Number(e.supported_features), n = Number(e.media_duration), r = (Date.now() - Date.parse(String(e.media_position_updated_at))) / 1e3, i = this.seek ?? Math.max(0, Math.min(n, Number(e.media_position) + (this.entity.state === "playing" && Number.isFinite(r) ? Math.max(0, r) : 0))), a = t & 2048 && Array.isArray(e.source_list) ? e.source_list.map(String) : [], o = (this.config.favorite_apps || "").split(",").map((e) => e.trim()).filter(Boolean), s = (e) => this.send("select_source", { source: e }), c = (this.config.commands || "").split(",").map((e) => e.trim()), l = [
			"DPAD_UP",
			"DPAD_DOWN",
			"DPAD_LEFT",
			"DPAD_RIGHT",
			"DPAD_CENTER",
			"BACK",
			"HOME"
		];
		return P`
      ${this.config.show_progress !== !1 && n > 0 && Number.isFinite(i) ? P`
        <div class="timeline"><span>${it(i)}</span>
          ${t & 2 ? P`<input type="range" aria-label="Seek" min="0" max=${n}
            .value=${String(i)} @input=${(e) => this.seek = e.target.valueAsNumber}
            @pointercancel=${() => this.seek = void 0}
            @change=${(e) => {
			let t = e.target.valueAsNumber;
			this.seek = void 0, this.send("media_seek", { seek_position: t });
		}}>` : P`<progress aria-label="Progress" max=${n} value=${i}></progress>`}
          <span>${it(n)}</span></div>` : I}
      <div class="tools">
        ${t & 8 ? P`<button aria-pressed=${!!e.is_volume_muted} @click=${() => this.send("volume_mute", { is_volume_muted: !e.is_volume_muted })}>${e.is_volume_muted ? "Unmute" : "Mute"}</button>` : I}
        ${a.length && this.config.sources !== !1 ? P`<select aria-label="Source"
          @change=${(e) => s(e.target.value)}>
          <option disabled ?selected=${!a.includes(String(e.source))}>Source</option>
          ${a.map((t) => P`<option ?selected=${t === e.source} .value=${t}>${t}</option>`)}
          </select>` : I}
      </div>
      ${o.some((e) => a.includes(e)) ? P`<div class="tools">
        ${o.filter((e) => a.includes(e)).map((t) => P`<button
          aria-pressed=${t === e.source} @click=${() => s(t)}>${t}</button>`)}</div>` : I}
      ${this.config.remote?.startsWith("remote.") ? P`<details><summary>Remote</summary><div class="remote">
        ${[
			"Up",
			"Down",
			"Left",
			"Right",
			"OK",
			"Back",
			"Home"
		].map((e, t) => P`
          <button aria-label=${e} @click=${() => this.send("send_command", { command: c[t] || l[t] })}>
          ${[
			"↑",
			"↓",
			"←",
			"→",
			"OK",
			"Back",
			"Home"
		][t]}</button>`)}
      </div></details>` : I}
      ${this.error ? P`<div role="alert">${this.error}</div>` : I}`;
	}
	static styles = o`
    :host{display:grid;gap:10px;min-width:0}
    .tools,.timeline{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .tools:empty{display:none}
    .timeline{font-size:12px;font-variant-numeric:tabular-nums;flex-wrap:nowrap}
    input,progress{accent-color:var(--primary-color);min-width:0;flex:1;width:0}
    button,select{background:color-mix(in srgb,currentColor 9%,transparent);border:0;
      border-radius:12px;min-height:40px;cursor:pointer;color:inherit;padding:0 12px;font:inherit}
    select{min-width:0;flex:1}option{color:var(--primary-text-color);background:var(--card-background-color)}
    [aria-pressed=true],.remote button:nth-child(5){background:var(--primary-color);color:var(--text-primary-color)}
    summary{cursor:pointer;padding:8px 0}
    .remote{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:270px;margin:0 auto}
    .remote button{border-radius:22px;min-height:44px;padding:0 5px}
    .remote button:nth-child(-n+4){font-size:21px}
    .remote button:nth-child(1){grid-area:1/2}.remote button:nth-child(2){grid-area:3/2}
    .remote button:nth-child(3){grid-area:2/1}.remote button:nth-child(4){grid-area:2/3}
    .remote button:nth-child(5){grid-area:2/2}.remote button:nth-child(6){grid-area:3/1}
    .remote button:nth-child(7){grid-area:3/3}
  `;
};
customElements.get("spire-media-tools") || customElements.define("spire-media-tools", at);
// src/entities/media-player.ts
var Q = {
	pause: 1,
	setVolume: 4,
	previousTrack: 16,
	nextTrack: 32,
	turnOn: 128,
	turnOff: 256,
	play: 16384
}, $ = {
	previous: "M19 4 L9 12 L19 20 Z M4 4 H7 V20 H4 Z",
	play: "M7 4 L20 12 L7 20 Z",
	pause: "M6 4 H10 V20 H6 Z M14 4 H18 V20 H14 Z",
	next: "M5 4 L15 12 L5 20 Z M17 4 H20 V20 H17 Z"
};
function ot(e, t) {
	let n = e.attributes.supported_features;
	return typeof n == "number" && (n & t) !== 0;
}
function st(e) {
	let { media_title: t, media_artist: n } = e.attributes;
	return !t && !n ? I : P`
    <div class="now-playing">
      ${t ? P`<div>${t}</div>` : I}
      ${n ? P`<div class="state">${n}</div>` : I}
    </div>
  `;
}
// src/entities/index.ts
var ct = {
	light: rt,
	media_player: (e, t, n, r) => {
		let i = t.state === "off", a = Qe(t), o = !i && !a, s = t.state === "playing" || t.state === "buffering", c = t.attributes.volume_level, l = (n, r = {}) => e.callService("media_player", n, r, { entity_id: t.entity_id }), u = (e, n, r, i) => ot(t, n) ? P`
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
        ` : I, d = ot(t, o ? Q.turnOff : Q.turnOn), f = ot(t, Q.previousTrack | Q.nextTrack | (s ? Q.pause : Q.play)), p = n.show_volume !== !1 && o && ot(t, Q.setVolume) && typeof c == "number" ? et({
			label: "Volume",
			slider: r,
			live: n.live_volume !== !1,
			value: Math.round(c * 100),
			valueText: `${Math.round(c * 100)}%`,
			min: 0,
			disabled: a,
			sendValue: (e) => l("volume_set", { volume_level: e / 100 })
		}) : I;
		return P`
    ${d ? $e(e, t, o) : I}
    ${n?.show_now_playing === !1 ? I : st(t)}
    ${!i && f ? P`
          <div class="media-buttons">
            ${u("Previous", Q.previousTrack, $.previous, "media_previous_track")}
            ${s ? u("Pause", Q.pause, $.pause, "media_pause") : u("Play", Q.play, $.play, "media_play")}
            ${u("Next", Q.nextTrack, $.next, "media_next_track")}
          </div>
        ` : I}
    ${p !== I && n.collapse_volume ? P`<details><summary>Volume · ${Math.round(Number(c) * 100)}%</summary>${p}</details>` : p}
    ${o && (Number(t.attributes.supported_features) & 2056 || t.attributes.media_duration || n.remote) ? P`<spire-media-tools .entity=${t} .hass=${e} .config=${n}></spire-media-tools>` : I}
  `;
	},
	switch: (e, t) => $e(e, t, t.state === "on")
};
function lt(e) {
	return ct[Ze(e)] !== void 0;
}
var ut = (e, t, n, r) => {
	let i = ct[Ze(t.entity_id)];
	return i ? i(e, t, n, r) : I;
}, dt = o`
  .blur{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(25px);
    opacity:.24;pointer-events:none;z-index:-1}
  .cover{float:left;width:64px;height:64px;object-fit:cover;border-radius:12px;margin-right:12px}
  .header{min-height:42px;min-width:0}
  .compact .content{gap:7px;padding:10px 12px}
  .compact .cover{width:40px;height:40px;border-radius:8px}
  .compact .media-button{flex-basis:38px;padding:8px}
  .expanded .content{gap:20px;padding:22px}
  .expanded .name{font-size:1.2em}
  .expanded .cover{width:96px;height:96px}
  .now-playing>div:first-child{font-size:1.1em;font-weight:600}
  summary{cursor:pointer;padding:8px 0}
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
`, ft = (e) => {
	e.target.hidden = !0;
}, pt = (e) => {
	e.target.hidden = !1;
}, mt = class extends V {
	slider = new Ge(this);
	actions = new We(this);
	static styles = [dt, Ue];
	static domain;
	static getConfigForm() {
		return qe(this.domain);
	}
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		failedArt: { state: !0 }
	};
	static getStubConfig(e, t, n) {
		let r = [...t, ...n], i = this.domain;
		return i ? { entity: r.find((e) => Je(e, i)) ?? i + ".example" } : { entity: r.find(lt) ?? r[0] ?? "light.example" };
	}
	getCardSize() {
		return this.config?.layout === "compact" ? 2 : this.config?.layout === "expanded" ? 5 : 3;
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
		if (t && !Je(e.entity, t)) throw Error("Choose a " + t.replace("_", " ") + " entity.");
		(this.config?.entity !== e.entity || this.config.live_volume !== e.live_volume || this.config.live_dimming !== e.live_dimming || this.config.show_volume !== e.show_volume) && this.slider.cancel(), this.actions.cancel(), this.config = e;
	}
	shouldUpdate(e) {
		let t = e.get("hass");
		if (e.has("config") || e.has("failedArt") || !t || !this.hass || !this.config) return !0;
		let n = this.config.entity;
		return t.connection !== this.hass.connection || t.config !== this.hass.config || t.themes !== this.hass.themes || t.states[n] !== this.hass.states[n] || t.formatEntityState !== this.hass.formatEntityState;
	}
	render() {
		if (!this.hass || !this.config) return I;
		let e = this.hass.states[this.config.entity];
		if (!e) return P`
        <ha-card>
          <div class="message">Entity not found: ${this.config.entity}</div>
        </ha-card>
      `;
		let t = this.config, n = e.attributes, r = e.entity_id.startsWith("media_player.") && e.state !== "off" && t.show_artwork !== !1 && typeof n.entity_picture == "string" && /^(?:\/(?!\/)|https?:\/\/)/i.test(n.entity_picture) ? n.entity_picture : "", i = Array.isArray(n.rgb_color) && n.rgb_color.length === 3 && n.rgb_color.every(Number.isFinite) ? "rgb(" + n.rgb_color.join(" ") + ")" : "#ffbd73", a = t.dynamic_background !== !1 && e.entity_id.startsWith("light.") && (e.state === "on" || this.slider.value !== void 0), o = 6 + (this.slider.value ?? Number(n.brightness ?? 255) / 2.55) * .24;
		return P`
      <ha-card class=${t.layout ?? "standard"} style=${Be(t)}
        @click=${() => G(t)}>
        ${r && r !== this.failedArt ? P`<img class="blur" alt="" referrerpolicy="no-referrer" src=${r}
          @error=${() => {
			this.failedArt = r;
		}} @load=${pt}>` : He(this.hass, e, t.icon, ["on", "playing"].includes(e.state))}
        <div class="content" style=${a ? "background:linear-gradient(115deg,color-mix(in srgb," + i + " " + o + "%,transparent),transparent)" : ""}>
          ${this.actions.button(t, this.hass, e, P`
            ${r ? P`<img class="cover" alt="" referrerpolicy="no-referrer" src=${r}
              @error=${ft} @load=${pt}>` : I}
            <span class="name">${t.name?.trim() || (n.friendly_name ?? e.entity_id)}</span>
            ${t.show_state === !1 ? I : P`<span class="state">${this.hass.formatEntityState(e)}</span>`}
          `)}
          ${ut(this.hass, e, this.config, this.slider)}
          ${this.slider.error ? P`<div role="alert">${this.slider.error}</div>` : I}
          ${Re(this.hass, e, t)}
        </div>
      </ha-card>
    `;
	}
}, ht = class extends mt {
	static domain = "media_player";
}, gt = class extends mt {
	static domain = "switch";
};
q("spire-card", mt, "Spire Universal Card", "Pick any entity and automatically show its available controls."), q("spire-media-player-card", ht, "Spire Media Player Card", "Choose a speaker or TV for playback, volume and now playing.", ht.domain), q("spire-switch-card", gt, "Spire Switch Card", "Control a switch or smart plug.", gt.domain);
// src/spire-light-test.ts
var _t = (e, t, n) => Math.min(n, Math.max(t, e));
q("spire-light-test", class extends V {
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		expanded: { state: !0 },
		white: { state: !0 },
		error: { state: !0 },
		busy: { state: !0 }
	};
	actions = new We(this);
	colors = new Ge(this);
	colorChannel;
	favorites = [];
	hold;
	repeat;
	dimmed = !1;
	dimValue = 1;
	brightness = new Ge(this);
	draft = {};
	setConfig(e) {
		if (!/^light\.[a-z0-9_]+$/.test(e.entity) || e.entity === "light.all") throw Error("Choose one light, such as light.desk_lamp");
		if (this.config?.entity !== e.entity) {
			this.endDim(!1), this.draft = {}, this.expanded = e.layout === "expanded";
			try {
				let t = JSON.parse(localStorage.getItem("spire.colors." + e.entity) ?? "[]");
				this.favorites = Array.isArray(t) ? t.filter((e) => Array.isArray(e) && e.length === 2 && e.every(Number.isFinite)).slice(0, 8) : [];
			} catch {
				this.favorites = [];
			}
			this.white = void 0, this.error = "";
		}
		(this.config?.entity !== e.entity || this.config.live_dimming !== e.live_dimming || this.config.show_brightness !== e.show_brightness || this.config.slider !== e.slider) && this.brightness.cancel(), this.config?.layout !== e.layout && (this.expanded = e.layout === "expanded"), this.actions.cancel(), this.colors.cancel(), this.config = e;
	}
	saveColors(e) {
		try {
			localStorage.setItem("spire.colors." + this.config.entity, JSON.stringify(e)), this.favorites = e, this.error = "", this.requestUpdate();
		} catch {
			this.error = "This browser cannot save favorites.";
		}
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.endDim(!1);
	}
	beginDim(e, t, n, r) {
		e.button === 0 && (this.dimmed = !1, r && (e.currentTarget.setPointerCapture(e.pointerId), this.hold = window.setTimeout(() => {
			this.dimmed = !0, G(this.config), this.dimValue = t;
			let e = () => {
				this.dimValue = Math.max(1, this.dimValue - 4), this.brightness.input(this.dimValue, n, this.config?.live_dimming !== !1), this.dimValue === 1 && window.clearInterval(this.repeat);
			};
			this.repeat = window.setInterval(e, 120), e();
		}, 500)));
	}
	endDim(e, t) {
		clearTimeout(this.hold), clearInterval(this.repeat), this.dimmed && e && t ? this.brightness.commit(this.dimValue, t) : this.dimmed && this.brightness.cancel();
	}
	static getConfigForm() {
		return qe("light");
	}
	static getStubConfig(e, t, n) {
		return { entity: [...t, ...n].find((e) => e.startsWith("light.") && e !== "light.all") ?? "light.example" };
	}
	async send(e, t = !1) {
		if (!this.hass || !this.config || this.busy) return;
		let n = this.config.entity;
		this.brightness.cancel(), this.colors.cancel(), this.busy = !0, this.error = "";
		try {
			await this.hass.callService("light", t ? "turn_off" : "turn_on", e, { entity_id: n });
		} catch (e) {
			this.error = e?.message || "The light did not respond.";
		} finally {
			this.draft = {}, this.busy = !1;
		}
	}
	render() {
		if (!this.hass || !this.config) return I;
		let e = this.hass.states[this.config.entity];
		if (!e) return P`<ha-card>Unknown light: ${this.config.entity}</ha-card>`;
		let t = e.attributes, n = Array.isArray(t.supported_color_modes) ? t.supported_color_modes : [], r = n.some((e) => [
			"hs",
			"xy",
			"rgb",
			"rgbw",
			"rgbww"
		].includes(e)), i = n.includes("color_temp"), a = r || i || n.includes("brightness") || n.includes("white"), o = i && (!r || (this.white ?? t.color_mode === "color_temp")), s = e.state === "on", c = !(s || e.state === "off") || !!this.busy, l = this.config.name?.trim() || String(t.friendly_name || e.entity_id), u = Array.isArray(t.hs_color) ? t.hs_color : [32, 53], d = Number(t.min_color_temp_kelvin || 2e3), f = Number(t.max_color_temp_kelvin || 6500), p = this.config.entity, m = (e) => this.hass.callService("light", "turn_on", { brightness_pct: e }, { entity_id: p }), h = {
			hue: Math.round(u[0]),
			saturation: Math.round(u[1]),
			brightness: this.brightness.value ?? _t(Math.round(Number(t.brightness ?? 255) * 100 / 255), 1, 100),
			kelvin: _t(Number(t.color_temp_kelvin || 3e3), d, f),
			...this.draft
		}, g = s || this.brightness.value !== void 0, { hue: _, saturation: v, kelvin: y, brightness: b } = h, ee = (e) => `color-mix(in srgb,#ffae58,#cce6ff ${100 * (e - d) / Math.max(1, f - d)}%)`, x = (e, t) => `hsl(${e} 100% ${100 - t / 2}%)`, S = this.draft.kelvin !== void 0 || this.draft.hue === void 0 && this.draft.saturation === void 0 && (t.color_mode === "color_temp" || !r) ? ee(y) : x(_, v), C = (e, t) => e === "kelvin" ? { color_temp_kelvin: t } : { hs_color: [e === "hue" ? t : _, e === "saturation" ? t : v] }, w = (e) => (t) => this.hass.callService("light", "turn_on", C(e, t), { entity_id: p }), T = (e, t, n, r, i) => P`
      <label class=${e}>
        ${e === "brightness" ? I : P`<span>${t}</span><output>${h[e]}${i}</output>`}
        <input type="range" aria-label=${t} min=${n} max=${r} .value=${String(h[e])}
          ?disabled=${c}
          @input=${(t) => {
			let n = t.target.valueAsNumber;
			e === "brightness" ? this.brightness.input(n, m, this.config?.live_dimming !== !1) : (this.colorChannel !== e && (this.colors.cancel(), this.colorChannel = e), this.draft[e] = n, this.config?.live_color !== !1 && this.colors.input(n, w(e), !0), this.requestUpdate());
		}}
          @pointercancel=${() => {
			e === "brightness" ? this.brightness.cancel() : (this.colors.cancel(), this.draft = {}, this.requestUpdate());
		}}
          @change=${(t) => {
			let n = t.target.valueAsNumber;
			return e === "brightness" ? this.brightness.commit(n, m) : this.config?.live_color === !1 ? this.send(C(e, n)) : this.colors.commit(n, w(e)).then(() => {
				this.draft[e] === n && delete this.draft[e], this.requestUpdate();
			});
		}}>
      </label>`, E = this.config, D = E.dynamic_background === !1 ? 0 : Math.round(8 + b * .38);
		return P`<ha-card class=${E.layout ?? "standard"} @click=${() => G(E)}
      style=${Be(E) + `--glow:${D}%;--bulb:${S};--hue:hsl(${_} 100% 50%);--level:${g ? b : 0}%`}>
      <div class="lamp ${this.config.show_brightness !== !1 && this.config.slider === "side" ? "side" : ""} ${g ? "on" : ""}">
        ${He(this.hass, e, E.icon, g)}
        <header>
          <button class="power" aria-label=${l + " power"} role="switch" aria-checked=${s}
            ?disabled=${c} @contextmenu=${(e) => e.preventDefault()}
            @pointerdown=${(e) => this.beginDim(e, b, m, a && s)}
            @pointerup=${() => this.endDim(!0, m)}
            @pointercancel=${() => this.endDim(!1)}
            @click=${(e) => {
			this.dimmed && e.detail || this.send(W(E), s), this.dimmed = !1;
		}}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round">
              <path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM9 20h6m-5 3h4"/>
            </svg>
          </button>
          ${r || i ? P`<button class="dot" aria-label="Light color" aria-expanded=${!!this.expanded}
            @click=${() => this.expanded = !this.expanded}></button>` : I}
        </header>
        ${this.actions.button({
			...E,
			double_tap: E.double_tap ?? "full"
		}, this.hass, e, P`
          <span class="value">${g && a ? b + "%" : this.hass.formatEntityState(e)}</span>
          <strong>${l}</strong>`)}
        ${a && this.config.show_brightness !== !1 ? T("brightness", "Brightness", 1, 100, "%") : I}
      </div>
      ${this.expanded && (r || i) ? P`<section>
        <header><strong>${l}</strong><button @click=${() => this.expanded = !1}>Done</button></header>
        ${r && i ? P`<nav>
          <button aria-pressed=${!o} @click=${() => this.white = !1}>Color</button>
          <button aria-pressed=${o} @click=${() => this.white = !0}>White</button>
        </nav>` : I}
        ${o ? T("kelvin", "Temperature", d, f, " K") : P`
          ${T("hue", "Hue", 0, 360, "°")}${T("saturation", "Saturation", 0, 100, "%")}`}
        <div class="presets">${(o ? Array.from({ length: 6 }, (e, t) => Math.round(d + (f - d) * t / 5)) : [
			350,
			29,
			55,
			150,
			210,
			275
		]).map((e, t) => P`<button ?disabled=${c}
            aria-label=${o ? e + " K" : [
			"Rose",
			"Amber",
			"Yellow",
			"Mint",
			"Blue",
			"Violet"
		][t]}
            style=${"--sample:" + (o ? ee(e) : x(e, 80))}
            @click=${() => this.send(o ? { color_temp_kelvin: e } : { hs_color: [e, 80] })}></button>`)}</div>
        ${!o && r ? P`<div class="favorites">
          <button ?disabled=${c || this.favorites.length >= 8}
            @click=${() => this.saveColors([...this.favorites, [_, v]])}>+ Save color</button>
          ${this.favorites.map(([e, t], n) => P`<span>
            <button class="saved" aria-label=${"Favorite " + (n + 1)} style=${"--sample:" + x(e, t)} ?disabled=${c}
              @click=${() => this.send({ hs_color: [e, t] })}></button>
            <button aria-label=${"Remove favorite " + (n + 1)} @click=${() => this.saveColors(this.favorites.filter((e, t) => t !== n))}>×</button>
          </span>`)}
        </div>` : I}
      </section>` : I}
      ${Re(this.hass, e, E)}
      ${this.error || this.brightness.error || this.colors.error ? P`<p role="alert">${this.error || this.brightness.error || this.colors.error}</p>` : I}
    </ha-card>`;
	}
	static styles = [o`
    ha-card{display:block;overflow:hidden;border-radius:20px;color:var(--primary-text-color);--well:color-mix(in srgb,currentColor 9%,transparent)}
    .lamp,section{position:relative;padding:16px}
    .lamp{box-sizing:border-box;min-height:184px;overflow:hidden;isolation:isolate}
    .lamp .backdrop{top:50%}
    .on{background:radial-gradient(ellipse at var(--level) 105%,color-mix(in srgb,var(--bulb) var(--glow),transparent),transparent 70%)}
    .side{padding-right:44px}
    .side.on{background:radial-gradient(ellipse at 105% calc(100% - var(--level)),color-mix(in srgb,var(--bulb) var(--glow),transparent),transparent 65%)}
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
    .gesture{display:block;text-align:left;padding:0;position:relative;z-index:1;max-width:100%}
    .value{display:block}
    .power{touch-action:none;user-select:none;-webkit-touch-callout:none}
    .compact .lamp{min-height:115px;padding:10px 12px 34px}
    .compact .side{padding-right:48px}
    .compact header{float:right;gap:6px}
    .compact .value{font-size:25px;line-height:32px;margin:0}
    .compact .gesture{max-width:calc(100% - 100px)}
    .expanded .lamp{min-height:210px}
    .favorites,.favorites span{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
    .favorites span{background:var(--well);border-radius:24px}
    .saved:before{content:"";display:block;background:var(--sample);width:26px;height:26px;border-radius:50%}
    .favorites button{color:var(--primary-color)}
    spire-countdown,spire-scheduler{padding:14px}
  `, Ue];
}, "Spire Light Card", "Control brightness, color and white temperature for one light.", "light");
// node_modules/lit-html/directives/repeat.js
var vt = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, yt = Ee(class extends De {
	constructor(e) {
		if (super(e), e.type !== Te.CHILD) throw Error("repeat() can only be used in text expressions");
	}
	dt(e, t, n) {
		let r;
		n === void 0 ? n = t : t !== void 0 && (r = t);
		let i = [], a = [], o = 0;
		for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
		return {
			values: a,
			keys: i
		};
	}
	render(e, t, n) {
		return this.dt(e, t, n).values;
	}
	update(e, [t, n, r]) {
		let i = Ne(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = U(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = U(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = U(i[d], a[m]), H(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = U(i[f], a[p]), H(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = vt(o, p, m), u = vt(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = H(e, i[d]);
					U(t, a[p]), c[p] = t;
				} else c[p] = U(n, a[p]), H(e, i[d], n), i[t] = null;
				p++;
			} else Pe(i[f]), f--;
		} else Pe(i[d]), d++;
		for (; p <= m;) {
			let t = H(e, c[m + 1]);
			U(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && Pe(e);
		}
		return this.ut = o, Me(e, c), F;
	}
});
q("spire-room-card", class extends V {
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		expanded: { state: !0 },
		error: { state: !0 }
	};
	actions = new We(this);
	static getConfigForm() {
		return {
			schema: [
				Ye("name", "Room name"),
				{
					name: "lights",
					label: "Lights",
					selector: { entity: {
						filter: { domain: "light" },
						multiple: !0
					} }
				},
				X("fan", "Ceiling fan", "fan"),
				X("player", "Media player", "media_player"),
				X("temperature", "Temperature", "sensor"),
				X("occupancy", "Occupancy", "binary_sensor"),
				Z("transition", "Light power fade (seconds)", 10, 0, .5),
				...Xe("room"),
				{
					name: "timer_target",
					label: "Countdown device",
					selector: { entity: { filter: { domain: [
						"light",
						"fan",
						"media_player",
						"switch"
					] } } }
				}
			],
			computeLabel: (e) => e.label,
			computeHelper: (e) => e.name === "icon" ? "Shown large and faint behind the card." : e.name === "timer_target" ? "Select the device this timer controls. Keep the card open without the Spire integration." : void 0
		};
	}
	static getStubConfig() {
		return { name: "My room" };
	}
	setConfig(e) {
		this.config && e.layout === this.config.layout || (this.expanded = e.layout === "expanded"), this.actions.cancel(), this.error = "", this.config = e;
	}
	async send(e, t) {
		this.error = "";
		let n = e.split(".")[0];
		try {
			await this.hass.callService(n, t, n === "light" ? W(this.config) : {}, { entity_id: e });
		} catch (e) {
			this.error = e.message || "Could not control this device.";
		}
	}
	row(e) {
		let t = this.hass.states[e];
		if (!t) return P`<div>${e} · Missing</div>`;
		let n = t.state !== "off", r = !["unavailable", "unknown"].includes(t.state), i = e.startsWith("media_player."), a = Number(t.attributes.supported_features), o = ["playing", "buffering"].includes(t.state);
		return P`<div class="row">
      <button class="device" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
			bubbles: !0,
			composed: !0,
			detail: { entityId: e }
		}))}>${t.attributes.friendly_name || e}
        <small>${this.hass.formatEntityState(t)}</small></button>
      ${i && n && a & (o ? 1 : 16384) ? P`<button class="chip" ?disabled=${!r}
        @click=${() => this.send(e, o ? "media_pause" : "media_play")}>${o ? "Pause" : "Play"}</button>` : I}
      ${!i || a & (n ? 256 : 128) ? P`<button class="chip" aria-pressed=${n && r}
        aria-label=${String(t.attributes.friendly_name || e) + " power"} ?disabled=${!r}
        @click=${() => this.send(e, n ? "turn_off" : "turn_on")}>${n && r ? "On" : "Off"}</button>` : I}
    </div>`;
	}
	render() {
		let e = this.hass, t = this.config;
		if (!e || !t) return I;
		let n = Array.isArray(t.lights) ? t.lights.filter((e) => e.startsWith("light.")) : [], r = [...new Set([
			...n,
			t.fan,
			t.player
		].filter((e) => !!e && /^(light|fan|media_player)\./.test(e)))], i = t.temperature ? e.states[t.temperature] : void 0, a = t.occupancy ? e.states[t.occupancy] : void 0, o = t.timer_target ? e.states[t.timer_target] : void 0, s = [
			...r.map((t) => e.states[t]),
			i,
			a
		].filter(Boolean).sort((e, t) => String(t?.last_changed).localeCompare(String(e?.last_changed)))[0], c = (t) => e.states[t] ? e.formatEntityState(e.states[t]) : "Missing", l = () => this.expanded = !this.expanded;
		return P`<ha-card class=${t.layout ?? "standard"} style=${Be(t)} @click=${() => G(t)}>
      ${He(e, void 0, t.icon)}
      <div class="row">
        ${this.actions.button(t, e, s, P`<strong>${t.name || "My room"}</strong>`, l)}
        ${i ? P`<b>${e.formatEntityState(i)}</b>` : I}
        <button class="chip" aria-label="Room controls" aria-expanded=${!!this.expanded} @click=${l}>
          ${this.expanded ? "−" : "+"}</button>
      </div>
      <div class="summary">
        ${a ? P`<span class=${a.state === "on" ? "active" : ""}>${a.state === "on" ? "Occupied" : a.state === "off" ? "Clear" : e.formatEntityState(a)}</span>` : I}
        ${n.length ? P`<span>${n.filter((t) => e.states[t]?.state === "on").length}/${n.length} lights on</span>` : I}
        ${t.fan ? P`<span>Fan · ${c(t.fan)}</span>` : I}
        ${t.player ? P`<span>Media · ${c(t.player)}</span>` : I}
        ${!r.length && !i && !a ? P`<small>Choose devices in the card editor.</small>` : I}
      </div>
      ${this.expanded ? yt(r, (e) => e, (e) => this.row(e)) : I}
      ${this.error ? P`<div role="alert">${this.error}</div>` : I}
      ${t.timer ? o ? P`<div class="timer">${o.attributes.friendly_name || o.entity_id}
        ${Re(e, o, t)}</div>` : P`<small>Choose a countdown device in the editor.</small>` : I}
    </ha-card>`;
	}
	static styles = [Ue, o`
    ha-card{padding:18px;color:var(--primary-text-color)}
    .compact{padding:10px}.expanded{padding:22px}
    .row,.summary{display:flex;align-items:center;gap:8px}
    .summary{flex-wrap:wrap;margin:10px 0;font-size:13px}
    .summary span,.chip{background:color-mix(in srgb,currentColor 8%,transparent);border-radius:20px;padding:6px 10px}
    .summary .active,.chip[aria-pressed=true]{background:var(--primary-color);color:var(--text-primary-color)}
    .row+.row,.summary+.row,.timer{padding-top:8px;margin-top:8px;border-top:1px solid var(--divider-color)}
    strong,b{font-size:1.25em}b{color:var(--primary-color)}
    button{cursor:pointer;background:none;border:0;font:inherit;color:inherit;min-height:40px;min-width:40px;padding:0}
    .device,.header{flex:1;text-align:left;overflow-wrap:anywhere}
    small{display:block;color:var(--secondary-text-color)}
  `];
}, "Spire Room Card", "See room conditions and expand to control individual devices.");
