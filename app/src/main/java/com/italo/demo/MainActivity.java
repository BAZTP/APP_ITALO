package com.italo.demo;
import android.app.Activity;
import android.os.Bundle;
import android.widget.*;
import android.graphics.Color;
import android.view.View;
import java.util.Locale;
public class MainActivity extends Activity {
 String[] names={"Margherita","Diavola","Quattro Formaggi","Prosciutto e Funghi","Carbonara","Bolognese","Pesto","Lasagna","Risotto ai Funghi","Bruschetta","Caprese","Arancini","Tiramisù","Panna Cotta","Cannoli","Limonada","Espresso","Agua"};
 int[] prices={850,1050,1150,1100,950,950,900,1100,1200,450,550,500,450,400,450,300,200,150}, qty=new int[18];
 LinearLayout body; TextView total;
 String money(int c){return String.format(Locale.US,"$%.2f",c/100.0);}
 int sum(){int n=0;for(int i=0;i<18;i++)n+=qty[i]*prices[i];return n;}
 TextView label(String s,int size){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(Color.rgb(52,75,50));t.setPadding(12,12,12,12);return t;}
 Button button(String s,Runnable r){Button b=new Button(this);b.setText(s);b.setOnClickListener(v->r.run());return b;}
 public void onCreate(Bundle b){super.onCreate(b);menu();}
 void base(String title){ScrollView scroll=new ScrollView(this);body=new LinearLayout(this);body.setOrientation(1);body.setPadding(20,24,20,24);body.setBackgroundColor(0xfff8f3e7);scroll.addView(body);setContentView(scroll);body.addView(label("ÍTALO • "+title,30));body.addView(label("Cucina italiana | Demostración",14));}
 void menu(){base("Menú");total=label("Carrito "+money(sum()),20);body.addView(total);body.addView(button("Ver carrito",()->cart()));body.addView(button("Reservar mesa",()->reserve()));for(int i=0;i<18;i++){final int j=i;String icon=i<4?"🍕":i<9?"🍝":i<12?"🥗":i<15?"🍰":"☕";body.addView(label(icon+"  "+names[i]+"  "+money(prices[i]),20));body.addView(button("Añadir",()->{qty[j]++;total.setText("Carrito "+money(sum()));}));}}
 void cart(){base("Carrito");for(int i=0;i<18;i++){if(qty[i]==0)continue;final int j=i;body.addView(label(names[i]+" × "+qty[i]+" — "+money(qty[i]*prices[i]),18));body.addView(button("Quitar uno",()->{qty[j]--;cart();}));}body.addView(label("Total "+money(sum()),24));body.addView(button("Volver al menú",()->menu()));if(sum()>0){body.addView(button("Simular pago aprobado",()->{java.util.Arrays.fill(qty,0);base("Pedido demo");body.addView(label("Pago simulado aprobado. No se ha enviado ningún pedido real.",20));body.addView(button("Inicio",()->menu()));}));body.addView(button("Simular pago rechazado",()->Toast.makeText(this,"Pago rechazado (simulación)",Toast.LENGTH_LONG).show()));}}
 void reserve(){base("Reservas");EditText date=new EditText(this);date.setHint("Fecha y hora");body.addView(date);EditText people=new EditText(this);people.setHint("Número de personas");people.setInputType(2);body.addView(people);body.addView(button("Simular reserva",()->{if(date.getText().toString().trim().isEmpty()||!people.getText().toString().matches("[1-9][0-9]?")){Toast.makeText(this,"Completa los datos",0).show();return;}Toast.makeText(this,"Reserva simulada; no enviada al restaurante",1).show();}));body.addView(button("Volver",()->menu()));}
}