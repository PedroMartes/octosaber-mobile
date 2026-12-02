import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Check } from 'lucide-react-native';
import {
  completeLesson,
  getCourse,
  getProgress,
  reopenLesson,
} from '../../services/api';
import { theme } from '../../styles/theme';
import { styles } from './styles';

export default function PlanoDeEstudosScreen({ navigation }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getProgress()
      .then((progress) =>
        Promise.all(
          progress.map(async (enrollment) => {
            const course = await getCourse(enrollment.id_curso);
            return {
              ...enrollment,
              aulas: course.aulas || [],
            };
          })
        )
      )
      .then((data) => {
        if (active) setCourses(data);
      })
      .catch((loadError) => {
        if (active) setError(loadError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const allLessons = useMemo(
    () => courses.flatMap((course) => course.aulas),
    [courses]
  );
  const completedLessons = allLessons.filter(
    (lesson) => Number(lesson.concluida) === 1
  ).length;
  const percentage = allLessons.length
    ? Math.round((completedLessons / allLessons.length) * 100)
    : 0;

  async function toggleLesson(lesson) {
    if (savingId) return;
    const markingComplete = Number(lesson.concluida) !== 1;
    setSavingId(lesson.id_aula);
    setError('');
    try {
      const progress = markingComplete
        ? await completeLesson(lesson.id_aula)
        : await reopenLesson(lesson.id_aula);
      const completedValue = markingComplete ? 1 : 0;
      const percentage = Number(progress.percentual_conclusao) || 0;

      setCourses((currentCourses) =>
        currentCourses.map((course) => {
          const containsLesson = course.aulas.some(
            (item) => String(item.id_aula) === String(lesson.id_aula)
          );
          return {
            ...course,
            ...(containsLesson
              ? {
                  percentual_conclusao: percentage,
                  status: progress.status,
                }
              : {}),
            aulas: course.aulas.map((item) =>
              String(item.id_aula) === String(lesson.id_aula)
                ? { ...item, concluida: completedValue }
                : item
            ),
          };
        })
      );
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation?.goBack()}
            activeOpacity={0.7}
          >
            <ArrowLeft color={theme.colors.white} size={20} />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.title}>Plano de Estudos</Text>
            <Text style={styles.subtitle}>Progresso dos seus cursos</Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Progresso geral</Text>
          <Text style={styles.progressSubtitle}>
            {completedLessons} de {allLessons.length} aulas concluídas ({percentage}%)
          </Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
          </View>
        </View>

        {loading ? <ActivityIndicator color={theme.colors.lime} /> : null}
        {error ? <Text style={{ color: theme.colors.red }}>{error}</Text> : null}

        {!loading && !error && courses.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.subject}>
              Matricule-se em um curso para acompanhar seu plano de estudos.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('HomeTabs', { screen: 'Cursos' })}
            >
              <Text style={{ color: theme.colors.lime }}>Explorar cursos</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {courses.map((course) => (
          <View key={course.id_curso}>
            <Text style={styles.sectionTitle}>{course.curso}</Text>
            {course.aulas.map((lesson) => {
              const isCompleted = Number(lesson.concluida) === 1;
              const isSaving = String(savingId) === String(lesson.id_aula);
              return (
                <View
                  key={lesson.id_aula}
                  style={[styles.card, isCompleted && styles.cardCompleted]}
                >
                  <View style={styles.cardInfo}>
                    <Text style={styles.discipline}>
                      Aula {lesson.numero_aula}
                    </Text>
                    <Text style={styles.subject}>{lesson.titulo}</Text>
                    <Text style={styles.duration}>
                      {lesson.duracao_minutos
                        ? `${lesson.duracao_minutos} min`
                        : 'Duração não informada'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.checkbox, isCompleted && styles.checkboxActive]}
                    onPress={() => toggleLesson(lesson)}
                    disabled={Boolean(savingId)}
                    activeOpacity={0.8}
                    accessibilityRole="checkbox"
                    accessibilityLabel={
                      isCompleted
                        ? `Desmarcar aula ${lesson.numero_aula} como concluída`
                        : `Marcar aula ${lesson.numero_aula} como concluída`
                    }
                    accessibilityState={{
                      checked: isCompleted,
                      disabled: Boolean(savingId),
                    }}
                  >
                    {isSaving ? (
                      <ActivityIndicator color={theme.colors.lime} size="small" />
                    ) : isCompleted ? (
                      <Check
                        color={theme.colors.background}
                        size={18}
                        strokeWidth={3}
                      />
                    ) : null}
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
