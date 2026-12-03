import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {provideIonicAngular,IonApp,IonContent} from '@ionic/angular/standalone';
type Dish={name:string;category:string;price:number;desc:string;id:number};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule,IonApp,IonContent],template:`
<ion-app><ion-content><main><header><div><small>CUCINA ITALIANA</small><h1>ÍTALO<span>.</span></h1></div><button class="bag" (click)="page='Carrito'">Bolsa · {{count}}</button></header>
<section *ngIf="page==='Inicio'||page==='Menú'"><div class="hero" *ngIf="page==='Inicio'"><div><small>LA DOLCE VITA</small><h2>Italia, en cada bocado.</h2><p>Sabores que reúnen.</p><button (click)="page='Menú'">Explorar menú →</button></div><img src="assets/dish-0.svg" alt="Ilustración de pizza"></div><h2>Descubre nuestro menú</h2><input aria-label="Buscar plato" placeholder="Busca tu plato favorito" [(ngModel)]="search"><div class="chips"><button *ngFor="let c of categories" [class.active]="category===c" (click)="category=c">{{c}}</button></div><div class="grid"><article *ngFor="let d of filtered"><div class="photo"><img [src]="'assets/dish-'+d.id+'.svg'" [alt]="d.name"><button class="heart" (click)="favorite(d.id)" [attr.aria-label]="'Favorito '+d.name">{{favorites.has(d.id)?'♥':'♡'}}</button></div><div class="info"><small>{{d.category}}</small><h3>{{d.name}}</h3><p>{{d.desc}}</p><div class="line"><strong>{{money(d.price)}}</strong><button (click)="add(d.id)">＋</button></div></div></article></div><p *ngIf="!filtered.length">No hay platos que coincidan.</p></section>
<section *ngIf="page==='Carrito'"><h2>Tu pedido</h2><p *ngIf="!count">Tu bolsa está vacía.</p><div class="order" *ngFor="let d of selected"><img [src]="'assets/dish-'+d.id+'.svg'" [alt]="d.name"><div><h3>{{d.name}}</h3><p>{{money(d.price*qty[d.id])}}</p></div><button (click)="remove(d.id)">−</button>{{qty[d.id]}}<button (click)="add(d.id)">+</button></div><h2>Total {{money(total)}}</h2><label>Modalidad <select [(ngModel)]="mode"><option>Retiro en local</option><option>Entrega a domicilio (demo)</option></select></label><p>Pago de prueba. No se solicitan tarjetas reales.</p><button class="primary" [disabled]="!count" (click)="pay(true)">Simular pago aprobado</button><button [disabled]="!count" (click)="pay(false)">Simular rechazo</button><p role="status">{{notice}}</p></section>
<section *ngIf="page==='Reservas'"><h2>Una mesa para ti</h2><p>Reserva de demostración, sin confirmación real.</p><label>Fecha y hora<input type="datetime-local" [(ngModel)]="date"></label><label>Personas<input type="number" min="1" max="12" [(ngModel)]="people"></label><button class="primary" (click)="reserve()">Solicitar reserva demo</button><p role="status">{{notice}}</p></section>
<section *ngIf="page==='Perfil'"><h2>Tu espacio</h2><p>Invitado · Modo demostración</p><h3>Favoritos</h3><p *ngFor="let d of favoriteDishes">{{d.name}} · {{money(d.price)}}</p><h3>Historial local</h3><p *ngFor="let o of orders">{{o}}</p><p>Los datos de esta sesión no se envían a ningún servidor.</p></section>
</main></ion-content><nav><button *ngFor="let n of tabs" [class.active]="page===n" (click)="go(n)"><span>{{icons[n]}}</span>{{n}}</button></nav></ion-app>`})
class App {
 page='Inicio'; tabs=['Inicio','Menú','Carrito','Reservas','Perfil'];icons:Record<string,string>={'Inicio':'⌂','Menú':'▤','Carrito':'▣','Reservas':'◷','Perfil':'◎'};
 categories=['Todo','Pizza','Pasta','Entradas','Postres','Bebidas'];category='Todo';search='';notice='';mode='Retiro en local';date='';people=2;favorites=new Set<number>();orders:string[]=[];qty:Record<number,number>={};
 dishes:Dish[]=[
{"name":"Margherita","category":"Pizza","price":850,"desc":"Tomate, mozzarella y albahaca","id":0},
{"name":"Diavola","category":"Pizza","price":1050,"desc":"Salami picante y mozzarella","id":1},
{"name":"Quattro Formaggi","category":"Pizza","price":1150,"desc":"Cuatro quesos italianos","id":2},
{"name":"Prosciutto e Funghi","category":"Pizza","price":1100,"desc":"Jamón y champiñones","id":3},
{"name":"Carbonara","category":"Pasta","price":950,"desc":"Huevo, queso y pimienta","id":4},
{"name":"Bolognese","category":"Pasta","price":950,"desc":"Ragú de carne y tomate","id":5},
{"name":"Pesto","category":"Pasta","price":900,"desc":"Albahaca y parmesano","id":6},
{"name":"Lasagna","category":"Pasta","price":1100,"desc":"Capas de pasta y ragú","id":7},
{"name":"Risotto ai Funghi","category":"Pasta","price":1200,"desc":"Arroz cremoso con hongos","id":8},
{"name":"Bruschetta","category":"Entradas","price":450,"desc":"Pan tostado y tomate","id":9},
{"name":"Caprese","category":"Entradas","price":550,"desc":"Mozzarella y tomate","id":10},
{"name":"Arancini","category":"Entradas","price":500,"desc":"Croquetas de arroz","id":11},
{"name":"Tiramisù","category":"Postres","price":450,"desc":"Café y mascarpone","id":12},
{"name":"Panna Cotta","category":"Postres","price":400,"desc":"Crema y frutos rojos","id":13},
{"name":"Cannoli","category":"Postres","price":450,"desc":"Masa crujiente y ricotta","id":14},
{"name":"Limonada","category":"Bebidas","price":300,"desc":"Limón fresco","id":15},
{"name":"Espresso","category":"Bebidas","price":200,"desc":"Café italiano","id":16},
{"name":"Agua","category":"Bebidas","price":150,"desc":"Agua mineral","id":17}];
 get filtered(){return this.dishes.filter(d=>(this.category==='Todo'||d.category===this.category)&& (d.name+' '+d.desc).toLowerCase().includes(this.search.toLowerCase()));}
 get selected(){return this.dishes.filter(d=>this.qty[d.id]>0)} get favoriteDishes(){return this.dishes.filter(d=>this.favorites.has(d.id))} get count(){return Object.values(this.qty).reduce((a,b)=>a+b,0)} get total(){return this.selected.reduce((a,d)=>a+d.price*this.qty[d.id],0)}
 money(c:number){return '$'+(c/100).toFixed(2)} add(id:number){this.qty[id]=(this.qty[id]||0)+1} remove(id:number){this.qty[id]=Math.max(0,(this.qty[id]||0)-1)} favorite(id:number){this.favorites.has(id)?this.favorites.delete(id):this.favorites.add(id)} go(n:string){this.page=n;this.notice=''} pay(ok:boolean){if(!this.count)return;if(ok){this.orders.unshift('Pedido demo · '+this.money(this.total)+' · '+this.mode);this.qty={};this.notice='Pago simulado aprobado.'}else this.notice='Pago simulado rechazado. Intenta de nuevo.'} reserve(){this.notice=this.date&&new Date(this.date).getTime()>Date.now()&&Number.isInteger(this.people)&&this.people>=1&&this.people<=12?'Solicitud demo registrada en esta pantalla.':'Selecciona una fecha futura y entre 1 y 12 personas.'}
}
bootstrapApplication(App,{providers:[provideIonicAngular()]}).catch(console.error);