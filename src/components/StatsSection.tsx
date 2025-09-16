import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const StatsSection: React.FC = () => {
  // Données pour les graphiques (mockées)
  const monthlyRevenueData = [
    { name: 'Jan', valeur: 4000 },
    { name: 'Fév', valeur: 4500 },
    { name: 'Mar', valeur: 5100 },
    { name: 'Avr', valeur: 6200 },
    { name: 'Mai', valeur: 7800 },
    { name: 'Juin', valeur: 8500 },
  ];

  const bookingTypeData = [
    { name: 'Standard', value: 45 },
    { name: 'Premium', value: 30 },
    { name: 'Business', value: 25 },
  ];

  const occupancyRateData = [
    { name: 'Lun', taux: 65 },
    { name: 'Mar', taux: 70 },
    { name: 'Mer', taux: 78 },
    { name: 'Jeu', taux: 85 },
    { name: 'Ven', taux: 92 },
    { name: 'Sam', taux: 95 },
    { name: 'Dim', taux: 88 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-[#007BFF] font-medium"
          >
            Performances et Statistiques
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
          >
            Optimisez Votre Activité Hôtelière
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Visualisez et analysez vos performances en temps réel grâce à nos tableaux de bord interactifs et intuitifs.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Graphique des revenus mensuels */}
          <motion.div
            variants={itemVariants}
            className="bg-white p-6 rounded-xl shadow-lg col-span-1 lg:col-span-2"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <h3 className="text-lg font-semibold mb-4">Revenus Mensuels</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlyRevenueData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#007BFF" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${value}€`} />
                  <Tooltip formatter={(value) => [`${value}€`, 'Revenus']} />
                  <Area
                    type="monotone"
                    dataKey="valeur"
                    stroke="#007BFF"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                    activeDot={{ r: 8 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-gray-500 text-sm">
                <span className="font-medium">+15.7%</span> par rapport au semestre précédent
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-[#007BFF] text-sm font-medium"
              >
                Voir rapport détaillé →
              </motion.button>
            </div>
          </motion.div>

          {/* Graphique des types de réservation */}
          <motion.div
            variants={itemVariants}
            className="bg-white p-6 rounded-xl shadow-lg"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <h3 className="text-lg font-semibold mb-4">Types de Réservation</h3>
            <div className="h-72 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={bookingTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label
                    animationBegin={200}
                    animationDuration={1200}
                  >
                    {bookingTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, 'Proportion']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="text-gray-500 text-sm">
                <span className="font-medium">Premium</span> en hausse de 8%
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-[#007BFF] text-sm font-medium"
              >
                Voir rapport détaillé →
              </motion.button>
            </div>
          </motion.div>

          {/* Graphique du taux d'occupation */}
          <motion.div
            variants={itemVariants}
            className="bg-white p-6 rounded-xl shadow-lg col-span-1 lg:col-span-3"
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
          >
            <h3 className="text-lg font-semibold mb-4">Taux d'Occupation Hebdomadaire</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occupancyRateData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `${value}%`} />
                  <Tooltip formatter={(value) => [`${value}%`, "Taux d'occupation"]} />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#40E0D0" stopOpacity={1} />
                      <stop offset="100%" stopColor="#007BFF" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                  <Bar 
                    dataKey="taux" 
                    fill="url(#barGradient)" 
                    radius={[5, 5, 0, 0]}
                    barSize={35}
                    animationDuration={1500}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Taux Moyen", value: "82%", trend: "+7%" },
                { label: "Nuitées", value: "1,452", trend: "+12%" },
                { label: "Revenu par Chambre", value: "210€", trend: "+15%" },
                { label: "Prix Moyen", value: "175€", trend: "+4%" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <h4 className="text-gray-500 text-sm">{stat.label}</h4>
                  <p className="font-semibold text-lg">{stat.value}</p>
                  <span className="text-green-500 text-xs">{stat.trend}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#007BFF] hover:bg-[#0056b3] text-white py-3 px-8 rounded-full font-medium"
          >
            Demander une démo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
