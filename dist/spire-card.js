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
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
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
		return this.elementProperties.get(e) ?? S;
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
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: C }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, D = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, O = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, ee = "?" + k, te = `<${ee}>`, A = document, j = () => A.createComment(""), M = (e) => e === null || typeof e != "object" && typeof e != "function", ne = Array.isArray, re = (e) => ne(e) || typeof e?.[Symbol.iterator] == "function", ie = "[ 	\n\f\r]", N = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ae = /-->/g, oe = />/g, P = RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), se = /'/g, ce = /"/g, le = /^(?:script|style|textarea|title)$/i, ue = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), F = ue(1), de = ue(2), I = Symbol.for("lit-noChange"), L = Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), R = A.createTreeWalker(A, 129);
function pe(e, t) {
	if (!ne(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return D === void 0 ? t : D.createHTML(t);
}
var me = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = N;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === N ? c[1] === "!--" ? o = ae : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = P) : (le.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = P) : o = oe : o === P ? c[0] === ">" ? (o = i ?? N, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? P : c[3] === "\"" ? ce : se) : o === ce || o === se ? o = P : o === ae || o === oe ? o = N : (o = P, i = void 0);
		let d = o === P && e[t + 1].startsWith("/>") ? " " : "";
		a += o === N ? n + te : l >= 0 ? (r.push(s), n.slice(0, l) + O + n.slice(l) + k + d) : n + k + (l === -2 ? t : d);
	}
	return [pe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, he = class e {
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
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(O)) {
					let t = u[o++], n = i.getAttribute(e).split(k), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? _e : r[1] === "?" ? ve : r[1] === "@" ? ye : V
					}), i.removeAttribute(e);
				} else e.startsWith(k) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (le.test(i.tagName)) {
					let e = i.textContent.split(k), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], j()), R.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], j());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ee) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(k, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += k.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = A.createElement("template");
		return n.innerHTML = e, n;
	}
};
function z(e, t, n = e, r) {
	if (t === I) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = M(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = z(e, i._$AS(e, t.values), i, r)), t;
}
var ge = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? A).importNode(t, !0);
		R.currentNode = r;
		let i = R.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new B(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new be(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = R.nextNode(), a++);
		}
		return R.currentNode = A, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, B = class e {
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
		e = z(this, e, t), M(e) ? e === L || e == null || e === "" ? (this._$AH !== L && this._$AR(), this._$AH = L) : e !== this._$AH && e !== I && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? re(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== L && M(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = he.createElement(pe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ge(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = fe.get(e.strings);
		return t === void 0 && fe.set(e.strings, t = new he(e)), t;
	}
	k(t) {
		ne(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(j()), this.O(j()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, V = class {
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
		if (i === void 0) e = z(this, e, t, 0), a = !M(e) || e !== this._$AH && e !== I, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = z(this, r[n + o], t, o), s === I && (s = this._$AH[o]), a ||= !M(s) || s !== this._$AH[o], s === L ? e = L : e !== L && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === L ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, _e = class extends V {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === L ? void 0 : e;
	}
}, ve = class extends V {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== L);
	}
}, ye = class extends V {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = z(this, e, t, 0) ?? L) === I) return;
		let n = this._$AH, r = e === L && n !== L || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== L && (n === L || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, be = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		z(this, e);
	}
}, xe = {
	M: O,
	P: k,
	A: ee,
	C: 1,
	L: me,
	R: ge,
	D: re,
	V: z,
	I: B,
	H: V,
	N: ve,
	U: ye,
	B: _e,
	F: be
};
(0, w.litHtmlPolyfillSupport)?.(he, B), (w.litHtmlVersions ??= []).push("3.3.3");
var Se = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new B(t.insertBefore(j(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Ce = globalThis, H = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Se(t, this.renderRoot, this.renderOptions);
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
H._$litElement$ = !0, H.finalized = !0, Ce.litElementHydrateSupport?.({ LitElement: H }), (0, Ce.litElementPolyfillSupport)?.({ LitElement: H }), (Ce.litElementVersions ??= []).push("4.2.2");
// node_modules/lit-html/directive.js
var we = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, Te = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), Ee = class {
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
}, { I: De } = xe, Oe = (e) => e, ke = () => document.createComment(""), U = (e, t, n) => {
	let r = e._$AA.parentNode, i = t === void 0 ? e._$AB : t._$AA;
	if (n === void 0) n = new De(r.insertBefore(ke(), i), r.insertBefore(ke(), i), e, e.options);
	else {
		let t = n._$AB.nextSibling, a = n._$AM, o = a !== e;
		if (o) {
			let t;
			n._$AQ?.(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t);
		}
		if (t !== i || o) {
			let e = n._$AA;
			for (; e !== t;) {
				let t = Oe(e).nextSibling;
				Oe(r).insertBefore(e, i), e = t;
			}
		}
	}
	return n;
}, W = (e, t, n = e) => (e._$AI(t, n), e), Ae = {}, je = (e, t = Ae) => e._$AH = t, Me = (e) => e._$AH, Ne = (e) => {
	e._$AR(), e._$AA.remove();
}, Pe = Te(class extends Ee {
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
// src/scheduler.ts
function Fe(e) {
	return F`<svg viewBox="0 0 24 24" aria-hidden="true">
    ${e ? de`<path d="M9 2h6M12 2v3m6 2 2-2"/>` : L}
    <circle cx="12" cy="${e ? 13.5 : 12}" r="${e ? 8.5 : 9.5}"></circle>
    <path d="${e ? "M12 9v5" : "M12 6v6l4 2"}"></path>
  </svg>`;
}
var Ie = class extends H {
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
          ${Fe(!e.clock)}<span>Turn ${e.power}<small>${this.describe(e)}</small></span>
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
          <button ?disabled=${this.busy} @click=${() => this.open(e)}>${Fe(e === "Timer")}${e}</button>`)}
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
customElements.get("spire-scheduler") || customElements.define("spire-scheduler", Ie);
// src/timer.ts
function Le(e, t, n) {
	return !t || !/^(light|switch|fan|media_player)\./.test(t.entity_id) ? L : n.timer !== !1 && e.config?.components.includes("spire") && e.connection ? Pe(t.entity_id, F`<spire-scheduler .hass=${e} .entity=${t}></spire-scheduler>`) : !n.timer || t.entity_id.startsWith("media_player.") && !(Number(t.attributes.supported_features) & 256) ? L : Pe(t.entity_id, F`<spire-countdown .hass=${e} .entity=${t}></spire-countdown>`);
}
var Re = class extends H {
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
		return F`<small>Dashboard timer · Keep this card open and awake.</small>
      ${this.due ? F`<div>Off in ${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}
        <button @click=${this.stop}>Cancel</button></div>` : F`<form @submit=${this.start}><label>Off in <input type="number" name="minutes"
          min="1" max="1440" value="15" required> min</label><button>Start timer</button></form>`}
      ${this.error ? F`<small role="alert">${this.error}</small>` : L}`;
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
customElements.get("spire-countdown") || customElements.define("spire-countdown", Re);
// src/experience.ts
function G(e) {
	let t = Number(e.transition);
	return t > 0 ? { transition: Math.min(t, 10) } : {};
}
function ze(e) {
	let t = e.accent;
	return (Array.isArray(t) && t.length === 3 && t.every(Number.isFinite) ? "--primary-color:rgb(" + t.join(" ") + ");" : "") + (Number(e.height) > 0 ? "--spire-height:" + Number(e.height) + "px;" : "") + "--round:" + Number(e.radius ?? 18) + "px;--opacity:" + (100 - Number(e.transparency ?? 0)) + "%;";
}
function Be(e, t) {
	if (!e.show_changed || !t?.last_changed) return L;
	let n = new Date(t.last_changed);
	return Number.isFinite(+n) ? F`<small class="stamp">Changed ${n.toLocaleString([], {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	})}</small>` : L;
}
function K(e) {
	e.haptics && typeof navigator < "u" && navigator.vibrate?.(15);
}
function Ve(e, t, n, r = !1) {
	let i = n?.trim() || void 0;
	if (!i && !t) return L;
	let a = e.themes?.darkMode ? "dark" : "";
	return F`<ha-state-icon class="backdrop ${r ? "active" : ""} ${a}" aria-hidden="true"
    .hass=${e} .stateObj=${t} .icon=${i}></ha-state-icon>`;
}
var He = o`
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
  /* In Mini the icon sits left of the button on the right edge, so it stays visible. */
  .mini .backdrop{width:64px;height:64px;--mdc-icon-size:64px;right:64px;top:min(50%,36px)}
`, Ue = class {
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
						...G(e)
					}, s) : r === "play" && o === "media_player" ? await t.callService(o, "media_play_pause", {}, s) : r === "toggle" && o && [
						"switch",
						"light",
						"fan",
						"media_player"
					].includes(o) ? await t.callService(o, n.state === "off" ? "turn_on" : "turn_off", o === "light" ? G(e) : {}, s) : this.error = "This shortcut is unavailable for this entity.";
				} catch (e) {
					this.error = e.message || "Action failed.";
				} finally {
					this.host.requestUpdate();
				}
			}
		};
		return F`<button type="button" class="header gesture"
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
      ${r}${Be(e, n)}
    </button>${this.error ? F`<div role="alert">${this.error}</div>` : L}`;
	}
}, We = class {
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
}, Ge = {
	entity: "Entity",
	name: "Display name",
	live_dimming: "Live dimming",
	live_volume: "Live volume",
	show_state: "Show device state",
	show_now_playing: "Show track and artist",
	show_volume: "Show volume slider",
	slider: "Brightness slider position",
	show_brightness: "Show brightness slider"
}, q = (e) => ({
	name: e,
	default: !0,
	selector: { boolean: {} }
});
function Ke(e) {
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
			...e === "light" ? [q("show_brightness"), {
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
			}] : [q("show_state")],
			...e === "media_player" ? [q("show_now_playing"), q("show_volume")] : [],
			...!e || e === "light" ? [q("live_dimming")] : [],
			...!e || e === "media_player" ? [q("live_volume")] : [],
			...!e || e === "light" ? [X("dynamic_background", "Light color background", !0), Q("transition", "Power fade (seconds)", 10, 0, .5)] : [],
			...e === "light" ? [X("live_color", "Live color and temperature", !0)] : [],
			...!e || e === "media_player" ? [
				X("show_artwork", "Album artwork", !0),
				X("show_progress", "Playback progress", !0),
				X("collapse_volume", "Collapse volume slider"),
				X("sources", "Source selector", !0),
				Je("favorite_apps", "Favorite sources or apps (comma-separated names)"),
				Z("remote", "Directional remote", "remote"),
				Je("commands", "Remote commands (up, down, left, right, OK, back, home)")
			] : [],
			...Xe(e)
		],
		computeLabel: ({ name: e, label: t }) => t ?? Ge[e],
		computeHelper: ({ name: t }) => t === "icon" ? "Shown large and faint behind the card. Clear it to use the " + (e === "light" ? "light" : "entity") + "’s own icon." : t === "height" ? Ye : t === "name" ? "Leave blank to use the entity name." : t === "timer" ? "Without the Spire integration, keep this card open for timers." : t === "commands" ? "Defaults to Android TV commands. Leave blank for Android TV." : t === "favorite_apps" ? "Use the exact names in the player’s source list." : void 0
	};
}
function qe(e, t) {
	return e.startsWith(t + ".") && e !== "light.all";
}
function J(e, t, n, r, i) {
	customElements.get(e) || (customElements.define(e, t), typeof window < "u" && (window.customCards ??= [], window.customCards.push({
		type: e,
		name: n,
		description: r,
		preview: !0,
		getEntitySuggestion: (t, n) => i && qe(n, i) ? { config: {
			type: "custom:" + e,
			entity: n
		} } : null
	})));
}
function Y(e, t, n, r) {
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
var X = (e, t, n = !1) => ({
	name: e,
	label: t,
	default: n,
	selector: { boolean: {} }
}), Z = (e, t, n) => ({
	name: e,
	label: t,
	selector: { entity: { filter: { domain: n } } }
}), Je = (e, t) => ({
	name: e,
	label: t,
	selector: { text: {} }
}), Q = (e, t, n, r, i = 1) => ({
	name: e,
	label: t,
	default: r,
	selector: { number: {
		min: 0,
		max: n,
		step: i,
		mode: "slider"
	} }
}), Ye = "0 lets the layout decide. A card never gets shorter than its contents, so choose Mini for the slimmest card.";
function Xe(e) {
	let t = [["details", "More info"], ["none", "Do nothing"]];
	return e === "room" ? t.unshift(["expand", "Expand or collapse"]) : t.push(["toggle", "Toggle power"]), e && e !== "light" || t.push(["full", "Full brightness"]), e && e !== "media_player" || t.push(["play", "Play or pause"]), [
		Y("layout", "Layout", "standard", [
			["mini", "Mini"],
			["compact", "Compact"],
			["standard", "Standard"],
			["expanded", "Expanded"]
		]),
		Q("height", "Minimum card height (px)", 400, 0),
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
		Q("radius", "Corner radius (px)", 40, 18),
		Q("transparency", "Background transparency (%)", 100, 0),
		X("show_changed", "Show last change"),
		X("haptics", "Haptic feedback"),
		X("timer", "Show countdown timer"),
		Y("tap", "Tap name", e === "room" ? "expand" : "details", t),
		Y("double_tap", "Double-tap name", e === "light" ? "full" : "none", t),
		Y("hold", "Hold name", "none", t)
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
	return F`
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
	return F`
    ${$e(e, t, i, G(n))}
    ${tt(t) ? et({
		label: "Brightness",
		slider: r,
		live: n.live_dimming !== !1,
		value: a,
		valueText: i ? `${a}%` : "–",
		min: 1,
		disabled: Qe(t),
		sendValue: (n) => e.callService("light", "turn_on", { brightness_pct: n }, { entity_id: t.entity_id })
	}) : L}
  `;
}, it = (e) => {
	let t = Math.floor(e);
	return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}, at = class extends H {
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
		return F`
      ${this.config.show_progress !== !1 && n > 0 && Number.isFinite(i) ? F`
        <div class="timeline"><span>${it(i)}</span>
          ${t & 2 ? F`<input type="range" aria-label="Seek" min="0" max=${n}
            .value=${String(i)} @input=${(e) => this.seek = e.target.valueAsNumber}
            @pointercancel=${() => this.seek = void 0}
            @change=${(e) => {
			let t = e.target.valueAsNumber;
			this.seek = void 0, this.send("media_seek", { seek_position: t });
		}}>` : F`<progress aria-label="Progress" max=${n} value=${i}></progress>`}
          <span>${it(n)}</span></div>` : L}
      <div class="tools">
        ${t & 8 ? F`<button aria-pressed=${!!e.is_volume_muted} @click=${() => this.send("volume_mute", { is_volume_muted: !e.is_volume_muted })}>${e.is_volume_muted ? "Unmute" : "Mute"}</button>` : L}
        ${a.length && this.config.sources !== !1 ? F`<select aria-label="Source"
          @change=${(e) => s(e.target.value)}>
          <option disabled ?selected=${!a.includes(String(e.source))}>Source</option>
          ${a.map((t) => F`<option ?selected=${t === e.source} .value=${t}>${t}</option>`)}
          </select>` : L}
      </div>
      ${o.some((e) => a.includes(e)) ? F`<div class="tools">
        ${o.filter((e) => a.includes(e)).map((t) => F`<button
          aria-pressed=${t === e.source} @click=${() => s(t)}>${t}</button>`)}</div>` : L}
      ${this.config.remote?.startsWith("remote.") ? F`<details><summary>Remote</summary><div class="remote">
        ${[
			"Up",
			"Down",
			"Left",
			"Right",
			"OK",
			"Back",
			"Home"
		].map((e, t) => F`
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
      </div></details>` : L}
      ${this.error ? F`<div role="alert">${this.error}</div>` : L}`;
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
var $ = {
	pause: 1,
	setVolume: 4,
	previousTrack: 16,
	nextTrack: 32,
	turnOn: 128,
	turnOff: 256,
	play: 16384
}, ot = {
	previous: "M19 4 L9 12 L19 20 Z M4 4 H7 V20 H4 Z",
	play: "M7 4 L20 12 L7 20 Z",
	pause: "M6 4 H10 V20 H6 Z M14 4 H18 V20 H14 Z",
	next: "M5 4 L15 12 L5 20 Z M17 4 H20 V20 H17 Z"
};
function st(e, t) {
	let n = e.attributes.supported_features;
	return typeof n == "number" && (n & t) !== 0;
}
function ct(e) {
	let { media_title: t, media_artist: n } = e.attributes;
	return !t && !n ? L : F`
    <div class="now-playing">
      ${t ? F`<div>${t}</div>` : L}
      ${n ? F`<div class="state">${n}</div>` : L}
    </div>
  `;
}
// src/entities/index.ts
var lt = {
	light: rt,
	media_player: (e, t, n, r) => {
		let i = t.state === "off", a = Qe(t), o = !i && !a, s = t.state === "playing" || t.state === "buffering", c = t.attributes.volume_level, l = (n, r = {}) => e.callService("media_player", n, r, { entity_id: t.entity_id }), u = (e, n, r, i) => st(t, n) ? F`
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
        ` : L, d = st(t, o ? $.turnOff : $.turnOn), f = st(t, $.previousTrack | $.nextTrack | (s ? $.pause : $.play)), p = n.show_volume !== !1 && o && st(t, $.setVolume) && typeof c == "number" ? et({
			label: "Volume",
			slider: r,
			live: n.live_volume !== !1,
			value: Math.round(c * 100),
			valueText: `${Math.round(c * 100)}%`,
			min: 0,
			disabled: a,
			sendValue: (e) => l("volume_set", { volume_level: e / 100 })
		}) : L;
		return F`
    ${d ? $e(e, t, o) : L}
    ${n?.show_now_playing === !1 ? L : ct(t)}
    ${!i && f ? F`
          <div class="media-buttons">
            ${u("Previous", $.previousTrack, ot.previous, "media_previous_track")}
            ${s ? u("Pause", $.pause, ot.pause, "media_pause") : u("Play", $.play, ot.play, "media_play")}
            ${u("Next", $.nextTrack, ot.next, "media_next_track")}
          </div>
        ` : L}
    ${p !== L && n.collapse_volume ? F`<details><summary>Volume · ${Math.round(Number(c) * 100)}%</summary>${p}</details>` : p}
    ${o && (Number(t.attributes.supported_features) & 2056 || t.attributes.media_duration || n.remote) ? F`<spire-media-tools .entity=${t} .hass=${e} .config=${n}></spire-media-tools>` : L}
  `;
	},
	switch: (e, t) => $e(e, t, t.state === "on")
};
function ut(e) {
	return lt[Ze(e)] !== void 0;
}
var dt = (e, t, n, r) => {
	let i = lt[Ze(t.entity_id)];
	return i ? i(e, t, n, r) : L;
}, ft = o`
  .blur{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(25px);
    opacity:.24;pointer-events:none;z-index:-1}
  .cover{float:left;width:64px;height:64px;object-fit:cover;border-radius:12px;margin-right:12px}
  .header{min-height:42px;min-width:0}
  /* Mini: tighter spacing, with the state beside the name instead of under it. */
  .mini .content{gap:4px;padding:6px 12px}
  .mini .header{min-height:32px}
  .mini .header > span{display:inline}
  .mini .state{margin-inline-start:6px}
  .mini .cover{width:32px;height:32px;border-radius:6px;margin-right:8px}
  .mini .media-button{flex-basis:32px;padding:6px}
  .mini .slider input{height:20px}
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
    /* Keeps rows at the top when a minimum height makes the card taller. */
    align-content: start;
    box-sizing: border-box;
    min-height: var(--spire-height, 0px);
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
`, pt = (e) => {
	e.target.hidden = !0;
}, mt = (e) => {
	e.target.hidden = !1;
}, ht = class extends H {
	slider = new We(this);
	actions = new Ue(this);
	static styles = [ft, He];
	static domain;
	static getConfigForm() {
		return Ke(this.domain);
	}
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		failedArt: { state: !0 }
	};
	static getStubConfig(e, t, n) {
		let r = [...t, ...n], i = this.domain;
		return i ? { entity: r.find((e) => qe(e, i)) ?? i + ".example" } : { entity: r.find(ut) ?? r[0] ?? "light.example" };
	}
	getCardSize() {
		return this.config?.layout === "mini" ? 1 : this.config?.layout === "compact" ? 2 : this.config?.layout === "expanded" ? 5 : 3;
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
		if (t && !qe(e.entity, t)) throw Error("Choose a " + t.replace("_", " ") + " entity.");
		(this.config?.entity !== e.entity || this.config.live_volume !== e.live_volume || this.config.live_dimming !== e.live_dimming || this.config.show_volume !== e.show_volume) && this.slider.cancel(), this.actions.cancel(), this.config = e;
	}
	shouldUpdate(e) {
		let t = e.get("hass");
		if (e.has("config") || e.has("failedArt") || !t || !this.hass || !this.config) return !0;
		let n = this.config.entity;
		return t.connection !== this.hass.connection || t.config !== this.hass.config || t.themes !== this.hass.themes || t.states[n] !== this.hass.states[n] || t.formatEntityState !== this.hass.formatEntityState;
	}
	render() {
		if (!this.hass || !this.config) return L;
		let e = this.hass.states[this.config.entity];
		if (!e) return F`
        <ha-card>
          <div class="message">Entity not found: ${this.config.entity}</div>
        </ha-card>
      `;
		let t = this.config, n = e.attributes, r = e.entity_id.startsWith("media_player.") && e.state !== "off" && t.show_artwork !== !1 && typeof n.entity_picture == "string" && /^(?:\/(?!\/)|https?:\/\/)/i.test(n.entity_picture) ? n.entity_picture : "", i = Array.isArray(n.rgb_color) && n.rgb_color.length === 3 && n.rgb_color.every(Number.isFinite) ? "rgb(" + n.rgb_color.join(" ") + ")" : "#ffbd73", a = t.dynamic_background !== !1 && e.entity_id.startsWith("light.") && (e.state === "on" || this.slider.value !== void 0), o = 6 + (this.slider.value ?? Number(n.brightness ?? 255) / 2.55) * .24;
		return F`
      <ha-card class=${t.layout ?? "standard"} style=${ze(t)}
        @click=${() => K(t)}>
        ${r && r !== this.failedArt ? F`<img class="blur" alt="" referrerpolicy="no-referrer" src=${r}
          @error=${() => {
			this.failedArt = r;
		}} @load=${mt}>` : Ve(this.hass, e, t.icon, ["on", "playing"].includes(e.state))}
        <div class="content" style=${a ? "background:linear-gradient(115deg,color-mix(in srgb," + i + " " + o + "%,transparent),transparent)" : ""}>
          ${this.actions.button(t, this.hass, e, F`
            ${r ? F`<img class="cover" alt="" referrerpolicy="no-referrer" src=${r}
              @error=${pt} @load=${mt}>` : L}
            <span class="name">${t.name?.trim() || (n.friendly_name ?? e.entity_id)}</span>
            ${t.show_state === !1 ? L : F`<span class="state">${this.hass.formatEntityState(e)}</span>`}
          `)}
          ${dt(this.hass, e, this.config, this.slider)}
          ${this.slider.error ? F`<div role="alert">${this.slider.error}</div>` : L}
          ${Le(this.hass, e, t)}
        </div>
      </ha-card>
    `;
	}
}, gt = class extends ht {
	static domain = "media_player";
}, _t = class extends ht {
	static domain = "switch";
};
J("spire-card", ht, "Spire Universal Card", "Pick any entity and automatically show its available controls."), J("spire-media-player-card", gt, "Spire Media Player Card", "Choose a speaker or TV for playback, volume and now playing.", gt.domain), J("spire-switch-card", _t, "Spire Switch Card", "Control a switch or smart plug.", _t.domain);
// src/spire-light-test.ts
var vt = (e, t, n) => Math.min(n, Math.max(t, e)), yt = [
	["Rose", 350],
	["Amber", 29],
	["Yellow", 55],
	["Mint", 150],
	["Blue", 210],
	["Violet", 275]
];
J("spire-light-test", class extends H {
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		expanded: { state: !0 },
		white: { state: !0 },
		error: { state: !0 },
		busy: { state: !0 }
	};
	actions = new Ue(this);
	colors = new We(this);
	colorChannel;
	favorites = [];
	presets = yt.map(([, e]) => [e, 80]);
	swapTimer;
	swapped = !1;
	hold;
	repeat;
	dimmed = !1;
	dimValue = 1;
	brightness = new We(this);
	draft = {};
	setConfig(e) {
		if (!/^light\.[a-z0-9_]+$/.test(e.entity) || e.entity === "light.all") throw Error("Choose one light, such as light.desk_lamp");
		if (this.config?.entity !== e.entity) {
			this.endDim(!1), this.draft = {}, this.expanded = e.layout === "expanded", this.favorites = this.loadColors("colors", e.entity).slice(0, 8);
			let t = this.loadColors("presets", e.entity);
			this.presets = yt.map(([, e], n) => t[n] ?? [e, 80]), this.white = void 0, this.error = "";
		}
		(this.config?.entity !== e.entity || this.config.live_dimming !== e.live_dimming || this.config.show_brightness !== e.show_brightness || this.config.slider !== e.slider) && this.brightness.cancel(), this.config?.layout !== e.layout && (this.expanded = e.layout === "expanded"), this.actions.cancel(), this.colors.cancel(), this.config = e;
	}
	loadColors(e, t) {
		try {
			let n = JSON.parse(localStorage.getItem("spire." + e + "." + t) ?? "[]");
			return Array.isArray(n) ? n.filter((e) => Array.isArray(e) && e.length === 2 && e.every(Number.isFinite)) : [];
		} catch {
			return [];
		}
	}
	saveColors(e, t = "colors") {
		try {
			localStorage.setItem("spire." + t + "." + this.config.entity, JSON.stringify(e)), t === "presets" ? this.presets = e : this.favorites = e, this.error = "", this.requestUpdate();
		} catch {
			this.error = "This browser cannot save favorites.";
		}
	}
	pressColor(e) {
		this.swapped = !1, clearTimeout(this.swapTimer), this.swapTimer = setTimeout(() => {
			this.swapped = !0, K(this.config), e();
		}, 550);
	}
	cancelColor() {
		clearTimeout(this.swapTimer), this.swapped = !1;
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.endDim(!1), this.cancelColor();
	}
	beginDim(e, t, n, r) {
		e.button === 0 && (this.dimmed = !1, r && (e.currentTarget.setPointerCapture(e.pointerId), this.hold = window.setTimeout(() => {
			this.dimmed = !0, K(this.config), this.dimValue = t;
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
		return Ke("light");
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
		if (!this.hass || !this.config) return L;
		let e = this.hass.states[this.config.entity];
		if (!e) return F`<ha-card>Unknown light: ${this.config.entity}</ha-card>`;
		let t = e.attributes, n = Array.isArray(t.supported_color_modes) ? t.supported_color_modes : [], r = n.some((e) => [
			"hs",
			"xy",
			"rgb",
			"rgbw",
			"rgbww"
		].includes(e)), i = n.includes("color_temp"), a = r || i || n.includes("brightness") || n.includes("white"), o = i && (!r || (this.white ?? t.color_mode === "color_temp")), s = e.state === "on", c = !(s || e.state === "off") || !!this.busy, l = this.config.name?.trim() || String(t.friendly_name || e.entity_id), u = Array.isArray(t.hs_color) ? t.hs_color : [32, 53], d = Number(t.min_color_temp_kelvin || 2e3), f = Number(t.max_color_temp_kelvin || 6500), p = this.config.entity, m = (e) => this.hass.callService("light", "turn_on", { brightness_pct: e }, { entity_id: p }), h = {
			hue: Math.round(u[0]),
			saturation: Math.round(u[1]),
			brightness: this.brightness.value ?? vt(Math.round(Number(t.brightness ?? 255) * 100 / 255), 1, 100),
			kelvin: vt(Number(t.color_temp_kelvin || 3e3), d, f),
			...this.draft
		}, g = s || this.brightness.value !== void 0, { hue: _, saturation: v, kelvin: y, brightness: b } = h, x = (e) => `color-mix(in srgb,#ffae58,#cce6ff ${100 * (e - d) / Math.max(1, f - d)}%)`, S = (e, t) => `hsl(${e} 100% ${100 - t / 2}%)`, C = this.draft.kelvin !== void 0 || this.draft.hue === void 0 && this.draft.saturation === void 0 && (t.color_mode === "color_temp" || !r) ? x(y) : S(_, v), w = (e, t) => e === "kelvin" ? { color_temp_kelvin: t } : { hs_color: [e === "hue" ? t : _, e === "saturation" ? t : v] }, T = (e) => (t) => this.hass.callService("light", "turn_on", w(e, t), { entity_id: p }), E = (e, t, n, r, i) => F`
      <label class=${e}>
        ${e === "brightness" ? L : F`<span>${t}</span><output>${h[e]}${i}</output>`}
        <input type="range" aria-label=${t} min=${n} max=${r} .value=${String(h[e])}
          ?disabled=${c}
          @input=${(t) => {
			let n = t.target.valueAsNumber;
			e === "brightness" ? this.brightness.input(n, m, this.config?.live_dimming !== !1) : (this.colorChannel !== e && (this.colors.cancel(), this.colorChannel = e), this.draft[e] = n, this.config?.live_color !== !1 && this.colors.input(n, T(e), !0), this.requestUpdate());
		}}
          @pointercancel=${() => {
			e === "brightness" ? this.brightness.cancel() : (this.colors.cancel(), this.draft = {}, this.requestUpdate());
		}}
          @change=${(t) => {
			let n = t.target.valueAsNumber;
			return e === "brightness" ? this.brightness.commit(n, m) : this.config?.live_color === !1 ? this.send(w(e, n)) : this.colors.commit(n, T(e)).then(() => {
				this.draft[e] === n && delete this.draft[e], this.requestUpdate();
			});
		}}>
      </label>`, D = (e, t, [n, r], i) => F`<button class=${t}
      aria-label=${e} title="Hold to replace with the current color" style=${"--sample:" + S(n, r)} ?disabled=${c}
      @pointerdown=${(e) => {
			e.button === 0 && this.pressColor(i);
		}}
      @pointerup=${() => clearTimeout(this.swapTimer)} @pointerleave=${() => this.cancelColor()}
      @pointercancel=${() => this.cancelColor()} @contextmenu=${(e) => e.preventDefault()}
      @click=${() => {
			this.swapped ? this.swapped = !1 : this.send({ hs_color: [n, r] });
		}}></button>`, O = this.config, k = O.dynamic_background === !1 ? 0 : Math.round(8 + b * .38);
		return F`<ha-card class=${O.layout ?? "standard"} @click=${() => K(O)}
      style=${ze(O) + `--glow:${k}%;--bulb:${C};--hue:hsl(${_} 100% 50%);--level:${g ? b : 0}%`}>
      <div class="lamp ${this.config.show_brightness !== !1 && this.config.slider === "side" ? "side" : ""} ${g ? "on" : ""}">
        ${Ve(this.hass, e, O.icon, g)}
        <header>
          <button class="power" aria-label=${l + " power"} role="switch" aria-checked=${s}
            ?disabled=${c} @contextmenu=${(e) => e.preventDefault()}
            @pointerdown=${(e) => this.beginDim(e, b, m, a && s)}
            @pointerup=${() => this.endDim(!0, m)}
            @pointercancel=${() => this.endDim(!1)}
            @click=${(e) => {
			this.dimmed && e.detail || this.send(G(O), s), this.dimmed = !1;
		}}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round">
              <path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM9 20h6m-5 3h4"/>
            </svg>
          </button>
          ${r || i ? F`<button class="dot" aria-label="Light color" aria-expanded=${!!this.expanded}
            @click=${() => this.expanded = !this.expanded}></button>` : L}
        </header>
        ${this.actions.button({
			...O,
			double_tap: O.double_tap ?? "full"
		}, this.hass, e, F`
          <span class="value">${g && a ? b + "%" : this.hass.formatEntityState(e)}</span>
          <strong>${l}</strong>`)}
        ${a && this.config.show_brightness !== !1 ? E("brightness", "Brightness", 1, 100, "%") : L}
      </div>
      ${this.expanded && (r || i) ? F`<section>
        <header><strong>${l}</strong><button @click=${() => this.expanded = !1}>Done</button></header>
        ${r && i ? F`<nav>
          <button aria-pressed=${!o} @click=${() => this.white = !1}>Color</button>
          <button aria-pressed=${o} @click=${() => this.white = !0}>White</button>
        </nav>` : L}
        ${o ? E("kelvin", "Temperature", d, f, " K") : F`
          ${E("hue", "Hue", 0, 360, "°")}${E("saturation", "Saturation", 0, 100, "%")}`}
        <div class="presets">${o ? Array.from({ length: 6 }, (e, t) => Math.round(d + (f - d) * t / 5)).map((e) => F`
          <button ?disabled=${c} aria-label=${e + " K"} style=${"--sample:" + x(e)}
            @click=${() => this.send({ color_temp_kelvin: e })}></button>`) : this.presets.map((e, t) => D(e[0] === yt[t][1] && e[1] === 80 ? yt[t][0] : "Color " + (t + 1), "", e, () => this.saveColors(this.presets.map((e, n) => n === t ? [_, v] : e), "presets")))}</div>
        ${!o && r ? F`<div class="favorites">
          <button ?disabled=${c || this.favorites.length >= 8}
            @click=${() => this.saveColors([...this.favorites, [_, v]])}>+ Save color</button>
          ${this.favorites.map((e, t) => F`<span>
            ${D("Favorite " + (t + 1), "saved", e, () => this.saveColors(this.favorites.map((e, n) => n === t ? [_, v] : e)))}
            <button aria-label=${"Remove favorite " + (t + 1)} @click=${() => this.saveColors(this.favorites.filter((e, n) => n !== t))}>×</button>
          </span>`)}
        </div>` : L}
      </section>` : L}
      ${Le(this.hass, e, O)}
      ${this.error || this.brightness.error || this.colors.error ? F`<p role="alert">${this.error || this.brightness.error || this.colors.error}</p>` : L}
    </ha-card>`;
	}
	static styles = [o`
    ha-card{display:block;overflow:hidden;border-radius:20px;color:var(--primary-text-color);--well:color-mix(in srgb,currentColor 9%,transparent)}
    .lamp,section{position:relative;padding:16px}
    .lamp{box-sizing:border-box;min-height:var(--spire-height,184px);overflow:hidden;isolation:isolate}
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
    .compact .lamp{min-height:var(--spire-height,115px);padding:10px 12px 34px}
    .compact .side{padding-right:48px}
    .compact header{float:right;gap:6px}
    .compact .value{font-size:25px;line-height:32px;margin:0}
    .compact .gesture{max-width:calc(100% - 100px)}
    .expanded .lamp{min-height:var(--spire-height,210px)}
    /* Mini: one slim row with the power button, name and color dot side by side.
       "display:contents" removes the header's own box, so its two buttons join
       that row, and "order" moves the color dot to the end. */
    .mini .lamp{display:flex;align-items:center;gap:10px;min-height:var(--spire-height,58px);padding:6px 12px 16px}
    .mini header{display:contents}
    .mini .lamp button{min-height:36px}
    .mini .power,.mini .dot{width:36px;flex:none}
    .mini .dot{order:1}
    .mini .gesture{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;flex:1;min-width:0}
    .mini strong{max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    .mini .value{order:1;margin:0;font:400 13px/16px system-ui;color:var(--secondary-text-color)}
    .mini .stamp{order:2}
    .mini .brightness input{height:16px}
    .mini .side{padding:6px 48px 6px 12px}
    .mini .side input{height:100%}
    .favorites,.favorites span{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
    .favorites span{background:var(--well);border-radius:24px}
    .saved:before{content:"";display:block;background:var(--sample);width:26px;height:26px;border-radius:50%}
    .favorites button{color:var(--primary-color)}
    .presets button,.saved{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}
    spire-countdown,spire-scheduler{padding:14px}
  `, He];
}, "Spire Light Card", "Control brightness, color and white temperature for one light.", "light");
// node_modules/lit-html/directives/repeat.js
var bt = (e, t, n) => {
	let r = /* @__PURE__ */ new Map();
	for (let i = t; i <= n; i++) r.set(e[i], i);
	return r;
}, xt = Te(class extends Ee {
	constructor(e) {
		if (super(e), e.type !== we.CHILD) throw Error("repeat() can only be used in text expressions");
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
		let i = Me(e), { values: a, keys: o } = this.dt(t, n, r);
		if (!Array.isArray(i)) return this.ut = o, a;
		let s = this.ut ??= [], c = [], l, u, d = 0, f = i.length - 1, p = 0, m = a.length - 1;
		for (; d <= f && p <= m;) if (i[d] === null) d++;
		else if (i[f] === null) f--;
		else if (s[d] === o[p]) c[p] = W(i[d], a[p]), d++, p++;
		else if (s[f] === o[m]) c[m] = W(i[f], a[m]), f--, m--;
		else if (s[d] === o[m]) c[m] = W(i[d], a[m]), U(e, c[m + 1], i[d]), d++, m--;
		else if (s[f] === o[p]) c[p] = W(i[f], a[p]), U(e, i[d], i[f]), f--, p++;
		else if (l === void 0 && (l = bt(o, p, m), u = bt(s, d, f)), l.has(s[d])) {
			if (l.has(s[f])) {
				let t = u.get(o[p]), n = t === void 0 ? null : i[t];
				if (n === null) {
					let t = U(e, i[d]);
					W(t, a[p]), c[p] = t;
				} else c[p] = W(n, a[p]), U(e, i[d], n), i[t] = null;
				p++;
			} else Ne(i[f]), f--;
		} else Ne(i[d]), d++;
		for (; p <= m;) {
			let t = U(e, c[m + 1]);
			W(t, a[p]), c[p++] = t;
		}
		for (; d <= f;) {
			let e = i[d++];
			e !== null && Ne(e);
		}
		return this.ut = o, je(e, c), I;
	}
});
J("spire-room-card", class extends H {
	static properties = {
		hass: { attribute: !1 },
		config: { state: !0 },
		expanded: { state: !0 },
		error: { state: !0 }
	};
	actions = new Ue(this);
	static getConfigForm() {
		return {
			schema: [
				Je("name", "Room name"),
				{
					name: "lights",
					label: "Lights",
					selector: { entity: {
						filter: { domain: "light" },
						multiple: !0
					} }
				},
				Z("fan", "Ceiling fan", "fan"),
				Z("player", "Media player", "media_player"),
				Z("temperature", "Temperature", "sensor"),
				Z("occupancy", "Occupancy", "binary_sensor"),
				Q("transition", "Light power fade (seconds)", 10, 0, .5),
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
			computeHelper: (e) => e.name === "height" ? Ye : e.name === "icon" ? "Shown large and faint behind the card." : e.name === "timer_target" ? "Select the device this timer controls. Keep the card open without the Spire integration." : void 0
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
			await this.hass.callService(n, t, n === "light" ? G(this.config) : {}, { entity_id: e });
		} catch (e) {
			this.error = e.message || "Could not control this device.";
		}
	}
	row(e) {
		let t = this.hass.states[e];
		if (!t) return F`<div>${e} · Missing</div>`;
		let n = t.state !== "off", r = !["unavailable", "unknown"].includes(t.state), i = e.startsWith("media_player."), a = Number(t.attributes.supported_features), o = ["playing", "buffering"].includes(t.state);
		return F`<div class="row">
      <button class="device" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", {
			bubbles: !0,
			composed: !0,
			detail: { entityId: e }
		}))}>${t.attributes.friendly_name || e}
        <small>${this.hass.formatEntityState(t)}</small></button>
      ${i && n && a & (o ? 1 : 16384) ? F`<button class="chip" ?disabled=${!r}
        @click=${() => this.send(e, o ? "media_pause" : "media_play")}>${o ? "Pause" : "Play"}</button>` : L}
      ${!i || a & (n ? 256 : 128) ? F`<button class="chip" aria-pressed=${n && r}
        aria-label=${String(t.attributes.friendly_name || e) + " power"} ?disabled=${!r}
        @click=${() => this.send(e, n ? "turn_off" : "turn_on")}>${n && r ? "On" : "Off"}</button>` : L}
    </div>`;
	}
	render() {
		let e = this.hass, t = this.config;
		if (!e || !t) return L;
		let n = Array.isArray(t.lights) ? t.lights.filter((e) => e.startsWith("light.")) : [], r = [...new Set([
			...n,
			t.fan,
			t.player
		].filter((e) => !!e && /^(light|fan|media_player)\./.test(e)))], i = t.temperature ? e.states[t.temperature] : void 0, a = t.occupancy ? e.states[t.occupancy] : void 0, o = t.timer_target ? e.states[t.timer_target] : void 0, s = [
			...r.map((t) => e.states[t]),
			i,
			a
		].filter(Boolean).sort((e, t) => String(t?.last_changed).localeCompare(String(e?.last_changed)))[0], c = (t) => e.states[t] ? e.formatEntityState(e.states[t]) : "Missing", l = () => this.expanded = !this.expanded;
		return F`<ha-card class=${t.layout ?? "standard"} style=${ze(t)} @click=${() => K(t)}>
      ${Ve(e, void 0, t.icon)}
      <div class="row">
        ${this.actions.button(t, e, s, F`<strong>${t.name || "My room"}</strong>`, l)}
        ${i ? F`<b>${e.formatEntityState(i)}</b>` : L}
        <button class="chip" aria-label="Room controls" aria-expanded=${!!this.expanded} @click=${l}>
          ${this.expanded ? "−" : "+"}</button>
      </div>
      <div class="summary">
        ${a ? F`<span class=${a.state === "on" ? "active" : ""}>${a.state === "on" ? "Occupied" : a.state === "off" ? "Clear" : e.formatEntityState(a)}</span>` : L}
        ${n.length ? F`<span>${n.filter((t) => e.states[t]?.state === "on").length}/${n.length} lights on</span>` : L}
        ${t.fan ? F`<span>Fan · ${c(t.fan)}</span>` : L}
        ${t.player ? F`<span>Media · ${c(t.player)}</span>` : L}
        ${!r.length && !i && !a ? F`<small>Choose devices in the card editor.</small>` : L}
      </div>
      ${this.expanded ? xt(r, (e) => e, (e) => this.row(e)) : L}
      ${this.error ? F`<div role="alert">${this.error}</div>` : L}
      ${t.timer ? o ? F`<div class="timer">${o.attributes.friendly_name || o.entity_id}
        ${Le(e, o, t)}</div>` : F`<small>Choose a countdown device in the editor.</small>` : L}
    </ha-card>`;
	}
	static styles = [He, o`
    ha-card{padding:18px;color:var(--primary-text-color);box-sizing:border-box;min-height:var(--spire-height,0px)}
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
    .mini{padding:4px 12px}.mini .summary{margin:2px 0 6px}
    .mini button{min-height:32px;min-width:32px}.mini strong,.mini b{font-size:1.05em}
  `];
}, "Spire Room Card", "See room conditions and expand to control individual devices.");
