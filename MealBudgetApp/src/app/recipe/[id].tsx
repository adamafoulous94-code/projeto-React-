import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
import { BackHeader, Button, colors, FoodImage, Screen, styles } from '../../components/ui';
import { ingredients, recipes } from '../../data/catalogue';
import { money, recipeCostCents } from '../../domain/plan';
import { useMealBudget } from '../../state/MealBudgetContext';

export default function RecipeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, copy } = useMealBudget();
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return <Screen bottom><BackHeader title={copy('Receita', 'Recipe')} /><Text style={styles.title}>{copy('Não encontrámos esta receita.', 'We couldn’t find this recipe.')}</Text><Button label={copy('Ir para o plano', 'Go to your plan')} onPress={() => router.replace('/')} /></Screen>;
  return <Screen bottom>
    <BackHeader title={copy('Hoje sabe bem.', 'Something good today.')} />
    <FoodImage source={recipe.image} label={recipe.name[state.language]} style={{ width: '100%', height: 240, borderRadius: 26 }} />
    <Text accessibilityRole="header" style={styles.title}>{recipe.name[state.language]}</Text>
    <View style={styles.row}>
      <Ionicons name="time-outline" size={18} color={colors.brown} /><Text style={styles.muted}>{recipe.minutes} min</Text>
      <Ionicons name="people-outline" size={18} color={colors.brown} /><Text style={styles.muted}>{state.plan.people} {copy(state.plan.people === 1 ? 'pessoa' : 'pessoas', state.plan.people === 1 ? 'person' : 'people')}</Text>
    </View>
    <View style={styles.notice}><Text style={styles.heading}>{money(recipeCostCents(recipe, state.plan.people), state.language)} {copy('por esta refeição', 'for this meal')}</Text><Text style={styles.muted}>{copy('Custo estimado das quantidades utilizadas. A compra considera embalagens completas.', 'Estimated cost of the quantities used. The shopping list counts whole packages.')}</Text></View>
    <View style={{ gap: 16 }}>
      <Text accessibilityRole="header" style={styles.heading}>{copy('Ingredientes', 'Ingredients')}</Text>
      {recipe.ingredients.map(item => {
        const ingredient = ingredients.find(entry => entry.id === item.id)!;
        return <View key={item.id} style={styles.between}><Text style={[styles.text, { flex: 1 }]}>{ingredient.name[state.language]}</Text><Text style={styles.muted}>{item.quantity * state.plan.people} {ingredient.unit}</Text></View>;
      })}
    </View>
    <View style={{ gap: 18 }}>
      <Text accessibilityRole="header" style={styles.heading}>{copy('Preparação', 'Preparation')}</Text>
      {recipe.steps.map((step, index) => <View key={index} style={[styles.row, { alignItems: 'flex-start' }]}><View style={[styles.iconButton, { width: 30, height: 30, borderRadius: 10 }]}><Text style={{ color: colors.brown, fontWeight: '700' }}>{index + 1}</Text></View><Text style={[styles.text, { flex: 1 }]}>{step[state.language]}</Text></View>)}
    </View>
    <View style={styles.notice}><Text style={styles.muted}>{copy('Receita e fotografia ilustrativas. Este exemplo ainda não filtra alergias. Confirma os ingredientes, os rótulos e os avisos de contaminação cruzada.', 'Illustrative recipe and photo. This sample does not filter allergies yet. Check ingredients, labels and cross-contamination warnings.')}</Text></View>
    <Button label={copy('Ver lista de compras', 'View shopping list')} onPress={() => router.navigate('/shopping')} />
  </Screen>;
}
