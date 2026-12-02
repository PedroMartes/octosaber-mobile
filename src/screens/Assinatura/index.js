import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { ArrowLeft, Check, Crown } from 'lucide-react-native';
import Mascote from '../../components/Mascote';
import { getSubscriptionPlans, logout } from '../../services/api';
import { theme } from '../../styles/theme';
import { styles } from './styles';

const planOrder = {
  MENSAL: 0,
  ANUAL: 1,
  GRATUITO: 2,
};

const planFeatures = {
  MENSAL: [
    'Cursos completos',
    'Questões e simulados',
    'Redações',
    'Biblioteca',
    'Certificados',
  ],
  ANUAL: [
    'Todos os recursos',
    '12 meses de acesso',
    'Novos conteúdos',
    'Biblioteca ampliada',
  ],
};

function formatCurrency(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    return 'Valor indisponível';
  }

  return amount.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export default function AssinaturaScreen({ navigation }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [switchingAccess, setSwitchingAccess] = useState(false);

  const loadPlans = useCallback(() => {
    setLoading(true);
    setError('');

    return getSubscriptionPlans()
      .then((availablePlans) =>
        setPlans(
          [...availablePlans].sort(
            (first, second) =>
              (planOrder[String(first.tipo).toUpperCase()] ?? 99) -
              (planOrder[String(second.tipo).toUpperCase()] ?? 99)
          )
        )
      )
      .catch((loadError) => setError(loadError.message))
      .finally(() => setLoading(false));
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadPlans();
    }, [loadPlans])
  );

  function selectPlan(plan) {
    const type = String(plan.tipo).toUpperCase();
    if (type === 'GRATUITO') {
      Alert.alert(
        'Trocar acesso',
        'Você será desconectado para entrar com outro tipo de conta.',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Sair',
            style: 'destructive',
            onPress: switchAccess,
          },
        ]
      );
      return;
    }

    const duration = type === 'ANUAL' ? 'anual' : 'mensal';
    Alert.alert(
      'Plano selecionado',
      `Plano ${duration} de ${formatCurrency(plan.valor)} selecionado. O pagamento será integrado em breve.`
    );
  }

  async function switchAccess() {
    setSwitchingAccess(true);
    setActionError('');

    try {
      await logout();
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    } catch (logoutError) {
      setActionError(logoutError.message);
    } finally {
      setSwitchingAccess(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Voltar ao perfil"
          >
            <ArrowLeft color={theme.colors.white} size={20} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Assinatura</Text>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroContent}>
            <View style={styles.badge}>
              <Crown color={theme.colors.lime} size={14} />
              <Text style={styles.badgeText}>OCTOSABER PREMIUM</Text>
            </View>
            <Text style={styles.heroTitle}>
              Mais estudo. Mais recursos. Mais evolução.
            </Text>
            <Text style={styles.heroDescription}>
              Escolha o plano para jovens e adultos. Alunos da rede pública
              elegíveis podem acessar gratuitamente por RA.
            </Text>
          </View>
          <View style={styles.mascot}>
            <Mascote variant="nivel20" size={84} />
            <Text style={styles.mascotLabel}>Ócto Premium</Text>
          </View>
        </View>

        {loading ? (
          <ActivityIndicator
            color={theme.colors.lime}
            style={styles.loading}
          />
        ) : null}

        {error ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={loadPlans} activeOpacity={0.8}>
              <Text style={styles.retryText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {actionError ? (
          <Text style={styles.errorText}>{actionError}</Text>
        ) : null}

        {!loading && !error && plans.length === 0 ? (
          <View style={styles.errorCard}>
            <Text style={styles.emptyText}>
              Nenhum plano está disponível no momento.
            </Text>
          </View>
        ) : null}

        {plans.map((plan) => {
          const type = String(plan.tipo).toUpperCase();
          const isAnnual = type === 'ANUAL';
          const isFree = type === 'GRATUITO';
          const duration = isAnnual ? '/ano' : '/mês';
          const features = planFeatures[type] || [];

          return (
            <View
              key={plan.id_plano}
              style={[styles.planCard, isAnnual && styles.featuredPlan]}
            >
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {isAnnual
                    ? 'MELHOR VALOR'
                    : isFree
                      ? 'REDE PÚBLICA'
                      : type}
                </Text>
              </View>

              <Text style={styles.planName}>{plan.nome}</Text>
              <Text style={styles.price}>
                {isFree ? 'GRÁTIS' : formatCurrency(plan.valor)}
                {!isFree ? <Text style={styles.pricePeriod}>{duration}</Text> : null}
              </Text>

              {isAnnual ? (
                <Text style={styles.planDescription}>
                  {formatCurrency(Number(plan.valor) / 12)}/mês no equivalente.
                </Text>
              ) : null}
              {isFree ? (
                <Text style={styles.planDescription}>
                  {plan.descricao ||
                    'Para alunos elegíveis mediante validação do RA e regras da instituição.'}
                </Text>
              ) : null}

              {features.length ? (
                <View style={styles.features}>
                  {features.map((feature) => (
                    <View key={feature} style={styles.feature}>
                      <Check color={theme.colors.lime} size={18} />
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              ) : null}

              <TouchableOpacity
                style={[
                  styles.planButton,
                  (isFree || isAnnual) && styles.secondaryButton,
                  switchingAccess && isFree && styles.disabledButton,
                ]}
                onPress={() => selectPlan(plan)}
                disabled={switchingAccess && isFree}
                activeOpacity={0.8}
                accessibilityRole="button"
              >
                {switchingAccess && isFree ? (
                  <ActivityIndicator color={theme.colors.white} />
                ) : (
                  <Text
                    style={[
                      styles.planButtonText,
                      (isFree || isAnnual) && styles.secondaryButtonText,
                    ]}
                  >
                    {isFree ? 'Trocar acesso' : isAnnual ? 'Assinar anual' : 'Assinar'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
