import { Sector } from '../types';

export const poaData: Sector[] = [
  {
    id: 'urbano',
    name: 'Sector Urbano (Distritos 1-6)',
    total: 3715811.00,
    programs: [
      { code: '1100-003', name: 'Mantenimiento y Ampliación de Agua en Área Urbana', amount: 284940 },
      { code: '1300-000', name: 'Desarrollo y Preservación del Medio Ambiente', amount: 175360 },
      { code: '1600-002', name: 'Servicios de Alumbrado Público', amount: 893141 },
      { code: '1700-002', name: 'Mejoramiento y Mantenimiento de Calles', amount: 330940 },
      { code: '1700-004', name: 'Mantenimiento de Infraestructura Urbana (Bacheos)', amount: 130940 },
      { code: '1800-007', name: 'Mejoramiento de Puentes y Bocacalles', amount: 197870 },
      { code: '1900-001', name: 'Servicios y Equipamiento de Catastro Municipal', amount: 100000 },
      { code: '2000-010', name: 'Mantenimiento y Refacción de Centros de Salud', amount: 130000 },
      { code: '2000-028', name: 'Adquisición de Equipamiento e Instrumental Médico', amount: 198700 },
      { code: '2100-006', name: 'Equipamiento de Unidades Educativas', amount: 28610 },
      { code: '2100-007', name: 'Mantenimiento de Unidades Educativas', amount: 158910 },
      { code: '2200-001', name: 'Promoción y Apoyo al Deporte', amount: 541700 },
      { code: '2300-001', name: 'Apoyo a la Cultura', amount: 30000 },
      { code: '2400-001', name: 'Mercado Municipal', amount: 4000 }
    ],
    projects: [
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Mejoramiento y Ampliación de Sistema de Agua Potable en San Borja', amount: 50000, community: 'San Borja Centro' },
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Construcción de muro perimetral en pozo de agua de la zona Luisita', amount: 90940, community: 'Zona Luisita' },
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Aporte de la zona Pueblo Viejo para conclusión de pozo de Villa San Antonio', amount: 5000, community: 'Zona Pueblo Viejo' },
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Aporte de la zona El Atajao para elevado de tanque de U.E. 18 de Noviembre', amount: 5000, community: 'Zona El Atajao' },
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Conclusión de tanque de agua zona Guerrilleros Lanza', amount: 40000, community: 'Zona Guerrilleros Lanza' },
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Construcción de Tanque de Agua zona Nuevo Mundo', amount: 80000, community: 'Zona Nuevo Mundo' },
      { code: '1100-003', program: 'Mantenimiento y Ampliación de Agua en Área Urbana', detail: 'Compra de tablero, flotador y conexión de agua de Sierra Morena', amount: 14000, community: 'Zona Sierra Morena' },
      
      { code: '1300-000', program: 'Desarrollo y Preservación del Medio Ambiente', detail: 'Refacción y Mejoramiento de Parques y Jardines', amount: 71480, community: 'San Borja Centro' },
      { code: '1300-000', program: 'Desarrollo y Preservación del Medio Ambiente', detail: 'Refacción de la plaza 1ro de mayo norte', amount: 20000, community: 'Zona 1ro de Mayo Norte' },
      { code: '1300-000', program: 'Desarrollo y Preservación del Medio Ambiente', detail: 'Compra de Parque Infantil para la Zona Guerrilleros Lanza', amount: 10940, community: 'Zona Guerrilleros Lanza' },
      { code: '1300-000', program: 'Desarrollo y Preservación del Medio Ambiente', detail: 'Rellenado con tierra en área verde de la zona El Paraíso', amount: 72940, community: 'Zona El Paraíso' },
      
      { code: '1600-002', program: 'Servicios de Alumbrado Público', detail: 'Servicio de Alumbrado Público en el Área Urbana de San Borja', amount: 128610, community: 'San Borja Centro' },
      { code: '1600-002', program: 'Servicios de Alumbrado Público', detail: 'Mantenimiento y Reposición de Postes, Brazos y Luminarias del Sector Urbano', amount: 753531, community: 'San Borja Centro' },
      { code: '1600-002', program: 'Servicios de Alumbrado Público', detail: 'Reposteo de postes de madera en Calles y Avenidas Zona 9 de Abril', amount: 2000, community: 'Zona 9 de Abril' },
      { code: '1600-002', program: 'Servicios de Alumbrado Público', detail: 'Reposteo de postes de madera en Calles y Avenidas Zona Luisita', amount: 2000, community: 'Zona Luisita' },
      { code: '1600-002', program: 'Servicios de Alumbrado Público', detail: 'Reposteo de postes de madera en Calles y Avenidas Zona Guerrilleros Lanza', amount: 2000, community: 'Zona Guerrilleros Lanza' },
      { code: '1600-002', program: 'Servicios de Alumbrado Público', detail: 'Dotación de Material Eléctrico para tendido en Zona Guerrilleros Lanza', amount: 5000, community: 'Zona Guerrilleros Lanza' },
      
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Mejoramiento y Mantenimiento de Calles en el área urbana de San Borja', amount: 130000, community: 'San Borja Centro' },
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Mejoramiento con Construcción de Jardineras en calle zona 9 de Abril', amount: 68940, community: 'Zona 9 de Abril' },
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Mejoramiento de Calles con tierra en zona 1ro de Mayo Norte', amount: 10000, community: 'Zona 1ro de Mayo Norte' },
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Levantamiento de plataforma con ripiado en Sierra Morena', amount: 40000, community: 'Zona Sierra Morena' },
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Mejoramiento de Calles con ripiado en zona 23 de Marzo', amount: 40000, community: 'Zona 23 de Marzo' },
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Levantamiento de Plataforma y Ripiado en Zona 16 de Julio', amount: 32000, community: 'Zona 16 de Julio' },
      { code: '1700-002', program: 'Mejoramiento y Mantenimiento de Calles', detail: 'Mejoramiento con cuneteado y perfilado en zona Guerrilleros Lanza', amount: 10000, community: 'Zona Guerrilleros Lanza' },
      
      { code: '1700-004', program: 'Mantenimiento de Infraestructura Urbana (Bacheos)', detail: 'Mantenimiento Infraestructura Urbana Bacheos', amount: 100000, community: 'San Borja Centro' },
      { code: '1700-004', program: 'Mantenimiento de Infraestructura Urbana (Bacheos)', detail: 'Bacheo en Lugares Críticos de la Calle 1ro de mayo Norte', amount: 30940, community: 'Zona 1ro de Mayo Norte' },
      
      { code: '1800-007', program: 'Mejoramiento de Puentes y Bocacalles', detail: 'Mejoramiento de Puentes Bocacalle Sector Urbano', amount: 42870, community: 'San Borja Centro' },
      { code: '1800-007', program: 'Mejoramiento de Puentes y Bocacalles', detail: 'Construcción de 2 puentes Bocacalle de concreto en zona 9 de Abril', amount: 32000, community: 'Zona 9 de Abril' },
      { code: '1800-007', program: 'Mejoramiento de Puentes y Bocacalles', detail: 'Construcción de 2 puentes bocacalle en zona 1ro de mayo Norte', amount: 32000, community: 'Zona 1ro de Mayo Norte' },
      { code: '1800-007', program: 'Mejoramiento de Puentes y Bocacalles', detail: 'Construcción de 1 puente bocacalle en zona Sierra Morena', amount: 16000, community: 'Zona Sierra Morena' },
      { code: '1800-007', program: 'Mejoramiento de Puentes y Bocacalles', detail: 'Construcción de 5 puentes bocacalle en calles de zona El Atajao', amount: 75000, community: 'Zona El Atajao' },
      
      { code: '1900-001', program: 'Servicios y Equipamiento de Catastro Municipal', detail: 'Compra de terreno en la zona Virgen del Carmen', amount: 100000, community: 'Zona Virgen del Carmen' },
      
      { code: '2000-010', program: 'Mantenimiento y Refacción de Centros de Salud', detail: 'Conclusión de 2 salas de internación Hospital Municipal J.E.O.M.', amount: 100000, community: 'Hospital J.E.O.M.' },
      { code: '2000-010', program: 'Mantenimiento y Refacción de Centros de Salud', detail: 'Refacción de Techo del Centro de Salud Sierra Morena', amount: 30000, community: 'Zona Sierra Morena' },
      
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Adquisición de Equipamiento, Mobiliario e Instrumental Medico Hospital J.E.O.M.', amount: 50000, community: 'Hospital J.E.O.M.' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Adquisición de Equipamiento, Mobiliario e Instrumental Médico y otros para los centros de Salud', amount: 50000, community: 'San Borja Centro' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona San Ignacio del Maniqui', amount: 10000, community: 'Zona San Ignacio' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona Guerrilleros Lanza', amount: 5000, community: 'Zona Guerrilleros Lanza' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona San Martin de Porres', amount: 10000, community: 'Zona San Martín' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona Sierra Morena', amount: 1940, community: 'Zona Sierra Morena' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona Nuevo Mundo', amount: 22940, community: 'Zona Nuevo Mundo' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona 1ro de Mayo Sur', amount: 10000, community: 'Zona 1ro de Mayo Sur' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona 1ro de Mayo Norte', amount: 10000, community: 'Zona 1ro de Mayo Norte' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona 23 de Marzo', amount: 10000, community: 'Zona 23 de Marzo' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona Pueblo Viejo', amount: 2000, community: 'Zona Pueblo Viejo' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona Virgen del Carmen', amount: 2940, community: 'Zona Virgen del Carmen' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona Pueblo Viejo (Soporte)', amount: 10940, community: 'Zona Pueblo Viejo' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Aporte al Centro de Salud Virgen del Carmen para Equipamiento por parte de la Zona el Atajao', amount: 2940, community: 'Zona El Atajao' },
      
      { code: '2100-006', program: 'Equipamiento de Unidades Educativas', detail: 'Equipamiento de Unidades Educativas del Área Urbana', amount: 28610, community: 'San Borja Centro' },
      
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Mantenimiento General de Infraestructuras de Unidades Educativas', amount: 42970, community: 'San Borja Centro' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción de Plataforma Polideportivo U.E. San Ignacio del Maniquí', amount: 10000, community: 'Zona San Ignacio' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Aporte Material de Construcción CEA José Ballivián (Zona Luisita)', amount: 10000, community: 'Zona Luisita' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Aporte Material de Construcción CEA José Ballivián (Sierra Morena)', amount: 1000, community: 'Zona Sierra Morena' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Aporte Material de Construcción CEA José Ballivián (Guerrilleros Lanza)', amount: 5000, community: 'Zona Guerrilleros Lanza' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Aporte Material de Construcción CEA José Ballivián (Zona El Atajao)', amount: 10000, community: 'Zona El Atajao' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción U.E. Cochabamba aporte zona Pueblo Viejo', amount: 10000, community: 'Zona Pueblo Viejo' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Apertura de Puerta con derribo concreto U.E. 18 de Noviembre aporte (Atajao)', amount: 10000, community: 'Zona El Atajao' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Conclusión de 2 aulas BTH U.E. Arnulfo Martínez (Aporte 1ro de Mayo Sur)', amount: 15000, community: 'Zona 1ro de Mayo Sur' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Material de relleno (Tierra) 40 Volquetadas U.E. 1ro de mayo (Aporte 1ro Mayo Sur)', amount: 14000, community: 'Zona 1ro de Mayo Sur' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Construcción de Graderías en Polideportivo U.E. 16 de Julio', amount: 30940, community: 'Zona 16 de Julio' },
      
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Promoción y Apoyo al Deporte (Refacción Polideportivos)', amount: 50000, community: 'San Borja Centro' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Enmallado del polideportivo San Ignacio del Maniquí', amount: 82940, community: 'Zona San Ignacio' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Construcción de Polideportivo de la zona los tajibos', amount: 102940, community: 'Zona Los Tajibos' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Levantamiento de plataforma en polideportivo guerrilleros lanza', amount: 25000, community: 'Zona Guerrilleros Lanza' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Rellenado con tierra del Polideportivo San Martín de Porres', amount: 10000, community: 'Zona San Martín' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Techado del Polideportivo de la Zona San Martín de Porres', amount: 30940, community: 'Zona San Martín' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Enmallado del polideportivo de la zona San Martín de Porres', amount: 52000, community: 'Zona San Martín' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Rellenado en cancha 23 de marzo y provisión de arcos metalicos', amount: 52940, community: 'Zona 23 de Marzo' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Mejoramiento y Refacción polideportivo zona 1ro de mayo Sur', amount: 59940, community: 'Zona 1ro de Mayo Sur' },
      { code: '2200-001', program: 'Promoción y Apoyo al Deporte', detail: 'Refacción y Ampliación en el polideportivo de la zona pueblo viejo', amount: 75000, community: 'Zona Pueblo Viejo' },
      
      { code: '2300-001', program: 'Apoyo a la Cultura', detail: 'Mejoramiento del centro Cultural de la zona el Paraíso', amount: 30000, community: 'Zona El Paraíso' },
      
      { code: '2400-001', program: 'Mercado Municipal', detail: 'Refacción de batería de baños en el mercado municipal', amount: 4000, community: 'San Borja Centro' }
    ]
  },
  {
    id: 'campesino',
    name: 'Sector Campesino (Distrito 7)',
    total: 627068.00,
    programs: [
      { code: '1100-005', name: 'Mantenimiento y Reparación de Agua Potable Rural', amount: 58988 },
      { code: '1800-003', name: 'Mejoramiento y Mantenimiento de Caminos Vecinales', amount: 300000 },
      { code: '1700-002', name: 'Mejoramiento de Calles en Área Urbana D-7', amount: 50000 },
      { code: '2000-010', name: 'Mantenimiento y Refacción de Centros de Salud', amount: 64960 },
      { code: '2000-028', name: 'Adquisición de Equipamiento e Instrumental Médico', amount: 32480 },
      { code: '2100-006', name: 'Equipamiento de Unidades Educativas', amount: 27840 },
      { code: '2100-007', name: 'Mantenimiento de Unidades Educativas', amount: 74240 },
      { code: '2300-004', name: 'Apoyo a la Cultura Área Rural', amount: 18560 }
    ],
    projects: [
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Mantenimiento sistema de agua San Bartolo', amount: 4915, community: 'San Bartolo' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Mantenimiento sistema de agua Carmen del Yacuma', amount: 4915, community: 'Carmen del Yacuma' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Mantenimiento tanque de agua Santa Elena del Caripo', amount: 4915, community: 'Santa Elena' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Adquisicion de bomba de agua semisurgente 3hp (Comunidades Las Abras y Galilea)', amount: 4915, community: 'Las Abras' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Limpieza de Pozo central de agua Tierra Santa', amount: 4915, community: 'Tierra Santa' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Limpieza de Pozo central de agua pinar del rio', amount: 4915, community: 'Pinar de Río' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Perforacion de 1 pozo de agua San Juan de Chaparina', amount: 4915, community: 'San Juan de Chaparina' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Perforación de 5 pozos de agua central Arroyo Hondo', amount: 4915, community: 'Arroyo Hondo' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Perforación de 5 pozos de agua central San Borja', amount: 4915, community: 'Central San Borja' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Adquisición de materiales agua Paraíso Charal', amount: 4915, community: 'Paraíso Charal' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Adquisición materiales agua 18 de Noviembre Charal', amount: 4915, community: '18 de Noviembre' },
      { code: '1100-005', program: 'Mantenimiento y Reparación de Agua Potable Rural', detail: 'Adquisición de materiales para sistema de agua La Embocada', amount: 4915, community: 'La Embocada' },
      
      { code: '1800-003', program: 'Mejoramiento y Mantenimiento de Caminos Vecinales', detail: 'Dotación de Combustible Central San Borja', amount: 54000, community: 'Central San Borja' },
      { code: '1800-003', program: 'Mejoramiento y Mantenimiento de Caminos Vecinales', detail: 'Dotación de combustible Central Sur', amount: 54000, community: 'Central Sur' },
      { code: '1800-003', program: 'Mejoramiento y Mantenimiento de Caminos Vecinales', detail: 'Dotación de combustible Central Arroyo Hondo', amount: 54000, community: 'Arroyo Hondo' },
      { code: '1800-003', program: 'Mejoramiento y Mantenimiento de Caminos Vecinales', detail: 'Dotación de combustibles Central 18 de Noviembre', amount: 54000, community: '18 de Noviembre' },
      { code: '1800-003', program: 'Mejoramiento y Mantenimiento de Caminos Vecinales', detail: 'Dotación de combustible Central Charal', amount: 54000, community: 'Paraíso Charal' },
      { code: '1800-003', program: 'Mejoramiento y Mantenimiento de Caminos Vecinales', detail: 'Dotación de combustible Central Pachene', amount: 30000, community: 'Pachene' },
      
      { code: '1700-002', program: 'Mejoramiento de Calles en Área Urbana D-7', detail: 'Mejoramiento y Mantenimiento de Calles en Área Urbana D-7', amount: 50000, community: 'Central San Borja' },
      
      { code: '2000-010', program: 'Mantenimiento y Refacción de Centros de Salud', detail: 'Conclusión de centro de tuberculosis La Embocada', amount: 32480, community: 'La Embocada' },
      { code: '2000-010', program: 'Mantenimiento y Refacción de Centros de Salud', detail: 'Ampliación de ambiente de Centro de Salud Galilea', amount: 32480, community: 'Galilea' },
      
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Compra de equipamiento médico centro de salud Las Abras', amount: 10826.66, community: 'Las Abras' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Compra de equipamiento Centro de Salud Junrreno (Aire acondicionado - Sistema electrico)', amount: 10826.66, community: 'Junrreno' },
      { code: '2000-028', program: 'Adquisición de Equipamiento e Instrumental Médico', detail: 'Compra y adquisicion de equipamientos médicos Centro de Salud Galilea', amount: 10826.66, community: 'Galilea' },
      
      { code: '2100-006', program: 'Equipamiento de Unidades Educativas', detail: 'Compra de Computadoras para las Unidades Educativas D-7', amount: 27840, community: 'Central San Borja' },
      
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Dotación de Material Conclusión 4 Aulas U.E. Paraíso (Charal)', amount: 7424, community: 'Paraíso Charal' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción U.E. Tierra Santa - Fase 2', amount: 7424, community: 'Tierra Santa' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Dotación Material para Batería de Baño U.E. San Bartolo (Central San Borja Fase 2)', amount: 7424, community: 'San Bartolo' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Dotación Material U.E. Oriente del Yacuma (Central San Borja Fase 2)', amount: 7424, community: 'Central San Borja' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Conclusión 2 aulas Unidad Educativa Santa Elena del Caripo', amount: 7424, community: 'Santa Elena' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción U.E. San Juan del Mato Central Sur - Fase 2', amount: 7424, community: 'Central Sur' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Construcción Batería Baño U.E. Las Mercedes (Central Sur Fase 2)', amount: 7424, community: 'Central Sur' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción Unidad Educativa Galilea', amount: 7424, community: 'Galilea' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción Unidad Educativa Puerta Lata', amount: 7424, community: 'Puerta Lata' },
      { code: '2100-007', program: 'Mantenimiento de Unidades Educativas', detail: 'Refacción Unidad Educativa Villa Gonzales', amount: 7424, community: 'Villa González' },
      
      { code: '2300-004', program: 'Apoyo a la Cultura Área Rural', detail: 'Actividades y fomento cultural rural D-7', amount: 18560, community: 'Central San Borja' }
    ]
  },
  {
    id: 'indigena',
    name: 'Sector Indígena (Distrito 8)',
    total: 1551496.00,
    programs: [
      { code: '1100-005', name: 'Agua Potable Rural', amount: 90656 },
      { code: '1300-001', name: 'Alumbrado Público', amount: 461928 },
      { code: '1800-005', name: 'Caminos Vecinales', amount: 150000 },
      { code: '2000-010', name: 'Centros de Salud', amount: 177000 },
      { code: '2100-006', name: 'Equipamiento Educativo', amount: 78840 },
      { code: '2100-007', name: 'Infraestructura Educativa', amount: 523072 },
      { code: '2200-001', name: 'Apoyo al Deporte', amount: 50000 },
      { code: '2500-001', name: 'Cultura Área Rural', amount: 20000 }
    ],
    projects: [
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Construcción de una Noria en Comunidad Santa Anita del Maniquí', amount: 12000, community: 'Santa Anita' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Construcción de una Noria en la Comunidad Jamanchi I', amount: 12000, community: 'Jamanchi I' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Construcción de una Noria en la Comunidad Las Maras', amount: 12000, community: 'Las Maras' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Construcción de una Noria en la Comunidad Las Minas', amount: 12000, community: 'Las Minas' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Construcción de una Noria en la Comunidad San José de Yaranda', amount: 12000, community: 'San José de Yaranda' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Construcción de pozo semisurgente en Puerto Triunfo', amount: 10000, community: 'Puerto Triunfo' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Mantenimiento de agua potable área indígena', amount: 20656, community: 'Comunidad Indígena' },
      
      { code: '1300-001', program: 'Alumbrado Público', detail: 'Mantenimiento y expansión de alumbrado público', amount: 461928, community: 'Comunidad Indígena' },
      
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Un puente rústico Arroyo Matto, tramo San Miguel y Martirio', amount: 24000, community: 'San Miguel' },
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Ampliación tramo San Miguel del Martirio - Martirio del Maniquí', amount: 20000, community: 'San Miguel' },
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Apertura camino centro de producción comunidad Tacuaral', amount: 40000, community: 'Tacuaral' },
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Mejoramiento caminos centro producción Comunidad La Cruz', amount: 35000, community: 'La Cruz' },
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Mantenimiento general de caminos vecinales', amount: 31000, community: 'Comunidad Indígena' },
      
      { code: '2000-010', program: 'Centros de Salud', detail: 'Construcción Centro de Salud Comunidad Cosincho Segunda Fase', amount: 117000, community: 'Cosincho' },
      { code: '2000-010', program: 'Centros de Salud', detail: 'Mantenimiento de Centro de Salud Sector Indígena', amount: 20000, community: 'Comunidad Indígena' },
      { code: '2000-010', program: 'Centros de Salud', detail: 'Refacción de Centro de Salud de Misión Fátima', amount: 40000, community: 'Misión Fátima' },
      
      { code: '2100-006', program: 'Equipamiento Educativo', detail: 'Compra de mobiliario y equipamiento escolar', amount: 78840, community: 'Comunidad Indígena' },
      
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción de la Unidad Educativa San Miguel del Martirio', amount: 70000, community: 'San Miguel' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción de la Unidad Educativa San Ramón', amount: 60000, community: 'San Ramón' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción de la Unidad Educativa Naranjalito', amount: 58072, community: 'Naranjalito' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Construcción aula rústica comunidad Jamsi Peyacdye', amount: 35000, community: 'Jamsi Peyacdye' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Construcción de dos aulas rústicas comunidad Chacal', amount: 70000, community: 'Chacal' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción de la Unidad Educativa Santa María', amount: 50000, community: 'Santa María' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Equipamiento U.E. Puerto San Borja', amount: 50000, community: 'Puerto San Borja' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Dos aulas rústicas U.E. Fuente Yucumo', amount: 40000, community: 'Fuente Yucumo' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Aula U.E. Puerto Codo 1ra Fase', amount: 40000, community: 'Puerto Codo' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Materiales metálicos U.E. Chimane', amount: 50000, community: 'Chimane' },
      
      { code: '2200-001', program: 'Apoyo al Deporte', detail: 'Fomento y equipamiento deportivo sector indígena', amount: 50000, community: 'Comunidad Indígena' },
      
      { code: '2500-001', program: 'Cultura Área Rural', detail: 'Fomento cultural indígena', amount: 20000, community: 'Comunidad Indígena' }
    ]
  },
  {
    id: 'yucumo',
    name: 'Sector Intercultural (D-9 Yucumo)',
    total: 2218681.00,
    programs: [
      { code: '1600-001', name: 'Residuos Sólidos', amount: 54812 },
      { code: '1800-001', name: 'Calles Urbanas Yucumo', amount: 497000 },
      { code: '1900-001', name: 'Fortalecimiento Maestranza', amount: 28000 },
      { code: '2000-010', name: 'Salud Integral Yucumo', amount: 250000 },
      { code: '2100-007', name: 'Educación Urbana', amount: 382279 },
      { code: '2200-001', name: 'Deporte Urbano', amount: 40000 },
      { code: '2300-001', name: 'Cultura y Patrimonio', amount: 40000 },
      { code: '2400-002', name: 'Vialidad e Intendencia', amount: 22992 },
      { code: '2000-011', name: 'Salud Disperso', amount: 144253 },
      { code: '1800-005', name: 'Caminos Disperso', amount: 305000 },
      { code: '2100-008', name: 'Educación Disperso', amount: 155685 },
      { code: '2500-002', name: 'Proyectos Dispersos Varios', amount: 163000 }
    ],
    projects: [
      { code: '1600-001', program: 'Residuos Sólidos', detail: 'Adquisición y Tratamiento de Residuos Sólidos Yucumo', amount: 54812, community: 'Yucumo Urbano' },
      
      { code: '1800-001', program: 'Calles Urbanas Yucumo', detail: 'Provisión de ripio, apertura y puentes en barrios varios', amount: 442000, community: 'Yucumo Urbano' },
      { code: '1800-001', program: 'Calles Urbanas Yucumo', detail: 'Mejoramiento de Av. Circunvalación Sur, acceso C.S. e U.E. Ingavi', amount: 20000, community: 'Yucumo Urbano' },
      { code: '1800-001', program: 'Calles Urbanas Yucumo', detail: 'Mejoramiento urbano de alumbrado de la pista y gas', amount: 15000, community: 'Yucumo Urbano' },
      { code: '1800-001', program: 'Calles Urbanas Yucumo', detail: 'Intervención de la Plaza Principal Yucumo', amount: 20000, community: 'Yucumo Urbano' },
      
      { code: '1900-001', program: 'Fortalecimiento Maestranza', detail: 'Equipamiento técnico para Maestranza Urbana', amount: 28000, community: 'Yucumo Urbano' },
      
      { code: '2000-010', program: 'Salud Integral Yucumo', detail: 'Mantenimiento, Refacción, Equipamiento C.S. Integral Yucumo', amount: 250000, community: 'Yucumo Urbano' },
      
      { code: '2100-007', program: 'Educación Urbana', detail: 'U.E. Santa Rita / U.E. San Francisco / Centro Humanístico', amount: 155239, community: 'Yucumo Urbano' },
      { code: '2100-007', program: 'Educación Urbana', detail: 'Equipamiento educación inicial y primaria', amount: 68560, community: 'Yucumo Urbano' },
      { code: '2100-007', program: 'Educación Urbana', detail: 'Mobiliario unidad educativa Yucumo', amount: 68560, community: 'Yucumo Urbano' },
      { code: '2100-007', program: 'Educación Urbana', detail: 'Provisión material construcción aulas U.E. Ingavi Industrial', amount: 68560, community: 'Yucumo Urbano' },
      { code: '2100-007', program: 'Educación Urbana', detail: 'Mejoramiento de la U.E. Los Olivos', amount: 21920, community: 'Yucumo Urbano' },
      
      { code: '2200-001', program: 'Deporte Urbano', detail: 'Equipamiento de canchas y polideportivos', amount: 40000, community: 'Yucumo Urbano' },
      
      { code: '2300-001', program: 'Cultura y Patrimonio', detail: 'Actividades culturales y conservación urbana', amount: 40000, community: 'Yucumo Urbano' },
      
      { code: '2400-002', program: 'Vialidad e Intendencia', detail: 'Trabajos preventivos viales urbanos', amount: 11820, community: 'Yucumo Urbano' },
      { code: '2400-002', program: 'Vialidad e Intendencia', detail: 'Equipamiento de Intendencia', amount: 11172, community: 'Yucumo Urbano' },
      
      { code: '2000-011', program: 'Salud Disperso', detail: 'Construcción de Laboratorio para el Centro de Salud Quiquibey', amount: 144253, community: 'Quiquibey' },
      
      { code: '1800-005', program: 'Caminos Disperso', detail: 'Mantenimiento de camino vecinal Pachene', amount: 90000, community: 'Pachene' },
      { code: '1800-005', program: 'Caminos Disperso', detail: 'Mejoramiento camino vecinal Quiquibey - Colonia Pucara', amount: 55000, community: 'Quiquibey' },
      { code: '1800-005', program: 'Caminos Disperso', detail: 'Mantenimiento caminos vecinales Central Pilón', amount: 50000, community: 'Central Pilón' },
      { code: '1800-005', program: 'Caminos Disperso', detail: 'Apertura de camino vecinal Quiquibey - Colonia 1ro de Abril', amount: 10000, community: 'Quiquibey' },
      { code: '1800-005', program: 'Caminos Disperso', detail: 'Mantenimiento de camino Central Yucumo (varias colonias)', amount: 100000, community: 'Yucumo Disperso' },
      
      { code: '2100-008', program: 'Educación Disperso', detail: 'Materiales construcción Polideportivo U.E. Charal', amount: 77685, community: 'Charal' },
      { code: '2100-008', program: 'Educación Disperso', detail: 'Refacción de la U.E. Puerta del Beni', amount: 25000, community: 'Puerta del Beni' },
      { code: '2100-008', program: 'Educación Disperso', detail: 'Refacción para la U.E. San Miguel de Chaparina', amount: 23000, community: 'San Miguel de Chaparina' },
      { code: '2100-008', program: 'Educación Disperso', detail: 'Mobiliario educativo disperso', amount: 30000, community: 'Yucumo Disperso' },
      
      { code: '2500-002', program: 'Proyectos Dispersos Varios', detail: 'Construcción de Tinglado', amount: 25000, community: 'Yucumo Disperso' },
      { code: '2500-002', program: 'Proyectos Dispersos Varios', detail: 'Adquisición de terreno Quiquibey', amount: 25000, community: 'Quiquibey' },
      { code: '2500-002', program: 'Proyectos Dispersos Varios', detail: 'Provisión de tuberías', amount: 7000, community: 'Yucumo Disperso' },
      { code: '2500-002', program: 'Proyectos Dispersos Varios', detail: 'Otros pequeños mejoramientos rurales', amount: 106000, community: 'Yucumo Disperso' }
    ]
  },
  {
    id: 'palmar',
    name: 'Sector Intercultural (D-10 El Palmar)',
    total: 704783.50,
    programs: [
      { code: '2000-015', name: 'Apoyo Salud', amount: 50000 },
      { code: '1300-001', name: 'Alumbrado Público', amount: 100000 },
      { code: '1100-005', name: 'Agua Potable Rural', amount: 215945.30 },
      { code: '1800-005', name: 'Caminos Vecinales', amount: 108675.70 },
      { code: '2000-010', name: 'Infraestructura Salud', amount: 90000 },
      { code: '2100-007', name: 'Infraestructura Educativa', amount: 108607.50 },
      { code: '2500-001', name: 'Cultura, Deporte y Otros', amount: 31555 }
    ],
    projects: [
      { code: '2000-015', program: 'Apoyo Salud', detail: 'Equipamiento e insumos médicos El Palmar', amount: 50000, community: 'El Palmar Urbano' },
      
      { code: '1300-001', program: 'Alumbrado Público', detail: 'Ampliación de tendido eléctrico y luminarias D-10', amount: 100000, community: 'El Palmar Urbano' },
      
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Mejoramiento de sistema de agua potable (Central Palmar)', amount: 91027.20, community: 'Central Palmar' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Perforación de pozos semisurgentes (Central Aroma)', amount: 50438.30, community: 'Central Aroma' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Red de agua, tanque y cañerías en C.S. Champions', amount: 17120.10, community: 'Champions' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Ampliación agua potable comunidad Laguna Blanca', amount: 17120.10, community: 'Laguna Blanca' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Compra de cañerías comunidad Villaborjana', amount: 17120.10, community: 'Villaborjana' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Compra de cañerías comunidad Sego', amount: 17120.10, community: 'Sego' },
      { code: '1100-005', program: 'Agua Potable Rural', detail: 'Compra de cañerías Colonia 1ro de Mayo (Central Aroma)', amount: 5000, community: 'Central Aroma' },
      
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Calles y bocacalles área urbana El Palmar', amount: 61955.70, community: 'El Palmar Urbano' },
      { code: '1800-005', program: 'Caminos Vecinales', detail: 'Mantenimiento caminos vecinales comunidades 3 Amigos y Yacuma C', amount: 46720, community: 'Tres Amigos' },
      
      { code: '2000-010', program: 'Infraestructura Salud', detail: 'Refacción Centro de Salud Villa Ingavi', amount: 60000, community: 'Villa Ingavi' },
      { code: '2000-010', program: 'Infraestructura Salud', detail: 'Refacción Centro de Salud Villa Florina', amount: 20000, community: 'Villa Florina' },
      { code: '2000-010', program: 'Infraestructura Salud', detail: 'Refacción Centro de Salud Palmar', amount: 10000, community: 'El Palmar Urbano' },
      
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción U.E. Villa Florina', amount: 20000, community: 'Villa Florina' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción U.E. Soledad', amount: 20000, community: 'Soledad' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción U.E. Villa Aroma', amount: 15000, community: 'Villa Aroma' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Refacción U.E. Villa Ingavi', amount: 18607.50, community: 'Villa Ingavi' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Apoyo Universidad Autónoma del Beni ID', amount: 10000, community: 'El Palmar Urbano' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Mantenimiento U.E. El Palmar A', amount: 10000, community: 'El Palmar Urbano' },
      { code: '2100-007', program: 'Infraestructura Educativa', detail: 'Mantenimiento Colegio Técnico Agropecuario Río Colorado', amount: 15000, community: 'Río Colorado' },
      
      { code: '2500-001', program: 'Cultura, Deporte y Otros', detail: 'Apoyo a la cultura área rural D-10', amount: 11855, community: 'El Palmar Urbano' },
      { code: '2500-001', program: 'Cultura, Deporte y Otros', detail: 'Fomento deportivo área rural D-10', amount: 5000, community: 'El Palmar Urbano' },
      { code: '2500-001', program: 'Cultura, Deporte y Otros', detail: 'Cierre de proyectos anteriores (Proyectos Concluidos)', amount: 14700, community: 'El Palmar Urbano' }
    ]
  }
];
