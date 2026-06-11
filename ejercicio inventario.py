nombres_productos = []
cantidades_stock = []
for i in range(len(nombres_productos)):
    nombre = nombres_productos [i]
    stock = cantidades_stock [I]
    suma_total += stock # suma_total = suma_ total + stock

    if: stock == 0:
        print (f"CRITICO: {nombre} Agotado.")
    else:
        if: stock < 5:
            print(F"ALERTA: {nombre} stock bajo {stock} unidades")
        else:
            print(f"{nombre}: stock excedente, aplicar descuento")
        else:
            print (f"{nombre}:stock saludable")
promedio = suma_total / n_productos
print(f"Total de productos: {n_productos}\n")
print(f"promedio de stock en bodega: {promedio}")
except ValueError:

print("Error: El numero de productos debe ser entero")


