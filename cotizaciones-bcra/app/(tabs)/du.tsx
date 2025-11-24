// import React, { useMemo } from 'react';
// import {
//   Text,
//   View,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
//   RefreshControl,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// // --- Imports ---
// import { useDolarQuotes } from '../../hooks/useDolarQuotes';
// import { QuoteCard, PairedQuoteCard, Zap, Clock } from '../../components';
// import { appStyles } from '../../styles/appStyles';






// // --- Componente Principal ---
// const App = () => {
//   const { quotes, isLoading, lastUpdated, fetchData, error } = useDolarQuotes();

//   // Filtramos los pares (Oficial, Blue, MEP, Cripto)
//   const pairedQuotes = useMemo(() => 
//     quotes.filter(q => q.type === 'paired'),
//     [quotes]
//   );
  
//   // Filtramos los valores únicos (Tarjeta)
//   const singleQuotes = useMemo(() => 
//     quotes.filter(q => q.type === 'single'),
//     [quotes]
//   );

//   return (
//     <SafeAreaView style={appStyles.container}>
//       <ScrollView
//         refreshControl={
//           <RefreshControl refreshing={isLoading} onRefresh={() => fetchData()} />
//         }
//         contentContainerStyle={appStyles.scrollContent}
//       >
//         {/* Encabezado */}
//         <View style={appStyles.header}>
//           <View style={appStyles.titleContainer}>
//             <Zap />
//             <Text style={appStyles.mainTitle}>Cotizaciones Dólar Argentina</Text>
//           </View>
//           <Text style={appStyles.subtitle}>Datos obtenidos de DolarApi.com</Text>
//         </View>

//         {/* Estado y Actualización */}
//         <View style={appStyles.statusContainer}>
//           <View style={appStyles.lastUpdatedContainer}>
//             <Clock />
//             <Text style={appStyles.lastUpdatedText}>
//               Última actualización: {lastUpdated ? lastUpdated.toLocaleTimeString('es-AR') : 'Cargando...'}
//             </Text>
//           </View>
//           <TouchableOpacity
//             onPress={() => fetchData()}
//             disabled={isLoading}
//             style={[appStyles.refreshButton, isLoading && appStyles.refreshButtonDisabled]}
//           >
//             {isLoading ? (
//               <View style={appStyles.loadingContainer}>
//                 <ActivityIndicator color="#fff" size="small" />
//                 <Text style={appStyles.refreshButtonText}>Actualizando...</Text>
//               </View>
//             ) : (
//               <Text style={appStyles.refreshButtonText}>Actualizar Ahora</Text>
//             )}
//           </TouchableOpacity>
//         </View>

//         {/* Mensaje de Error */}
//         {error && (
//           <View style={appStyles.errorContainer}>
//             <Text style={appStyles.errorText}>
//               <Text style={appStyles.errorBold}>Error:</Text> {error}
//             </Text>
//           </View>
//         )}
        
//         {/* Sección de Dólares Pares */}
//         <Text style={appStyles.sectionTitle}>Cotizaciones del Mercado</Text>
//         {pairedQuotes.map(quote => (
//           <PairedQuoteCard 
//             key={quote.id} 
//             title={quote.title}
//             subtitle={quote.subtitle}
//             compra={quote.compra || 0}
//             venta={quote.venta || 0}
//             changeCompra={quote.changeCompra || 0}
//             changeVenta={quote.changeVenta || 0}
//             icon={quote.icon}
//             id={quote.id}
//           />
//         ))}

//         {/* Sección de Dólar Tarjeta */}
//         <Text style={appStyles.sectionTitle}>Consumo Exterior</Text>
//         {singleQuotes.map(quote => (
//           <QuoteCard 
//             key={quote.id}
//             title={quote.title}
//             subtitle={quote.subtitle}
//             value={quote.value || 0}
//             change={quote.change || 0}
//             icon={quote.icon}
//             id={quote.id}
//           />
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default App;