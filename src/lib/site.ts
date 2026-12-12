export const siteConfig = {
  name: "Heladeria Feliz",
  description: "Una aplicación para gestionar una heladería permite administrar productos, sabores, inventario, ventas y pedidos desde una sola plataforma. Facilita el registro de clientes, control de empleados, seguimiento de ingresos y generación de reportes. Su objetivo es optimizar los procesos del negocio, mejorar la atención al cliente y aumentar la rentabilidad.",
  archetype: "saas_tool" as
    | "storefront"
    | "dashboard"
    | "workflow"
    | "saas_tool"
    | "content",
  primaryColor: "#0f766e",
} as const;
