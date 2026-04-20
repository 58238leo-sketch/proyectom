import { Routes } from '@angular/router';
import { VentaComponent } from './components/venta/venta.component';
import { RegistroComponent } from './components/registro/registro.component';
import { InventarioComponent } from './components/inventario/inventario.component';
import { EmpleadoComponent } from './components/empleado/empleado.component';
import { SucursalComponent } from './components/sucursal/sucursal.component';
import { verifyHostBindings } from '@angular/compiler';
import { ProductoComponent } from './components/producto/producto.component';



export const routes: Routes = [
  // 1. Define la ruta explícita para productos
  { path: 'producto', component: ProductoComponent }, 
  
  // 2. Ruta para compras
  { path: 'venta', component: VentaComponent},

  // 3. Ruta para registro
  { path: 'registro', component: RegistroComponent},
  

  //4. Ruta inventario
  { path: 'inventario', component: InventarioComponent},

  //5. Ruta de empleado
  { path: 'empleado', component: EmpleadoComponent},

  // Ruta de Sucursal
  { path: 'sucursal', component: SucursalComponent},

  // 3. Ruta por defecto (Raíz):
  // "Si el usuario entra a la web sin nada más, mándalo a /producto"
  { path: '', redirectTo: 'registro', pathMatch: 'full' } 
];