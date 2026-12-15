import { LessonQuizPack } from '../../src/components/quiz';
import { ARRAY_LIST_QUIZ } from './array-linked-list';
import { BALANCED_TREES_QUIZ } from './balanced-trees';
import { BIG_O_QUIZ } from './big-o';
import { BINARY_SEARCH_QUIZ } from './binary-search';
import { BST_QUIZ } from './bst';
import { DIRECTED_GRAPHS_QUIZ } from './directed-graphs';
import { ELEMENTARY_SORTS_QUIZ } from './elementary-sorts';
import { HASH_TABLES_QUIZ } from './hash-tables';
import { INTRO_DSA_QUIZ } from './intro-dsa';
import { MERGESORT_QUIZ } from './mergesort';
import { MST_QUIZ } from './mst';
import { PRIORITY_QUEUE_QUIZ } from './priority-queue';
import { QUICKSORT_QUIZ } from './quicksort';
import { SHORTEST_PATHS_QUIZ } from './shortest-paths';
import { STACK_QUEUE_QUIZ } from './stack-queue';
import { SYMBOL_TABLES_QUIZ } from './symbol-tables';
import { UNDIRECTED_GRAPHS_QUIZ } from './undirected-graphs';
import { UNION_FIND_QUIZ } from './union-find';

export const QUIZ_PACKS: Record<string, LessonQuizPack> = {
  'intro-dsa': INTRO_DSA_QUIZ,
  'big-o': BIG_O_QUIZ,
  'array-linked-list': ARRAY_LIST_QUIZ,
  'stack-queue': STACK_QUEUE_QUIZ,
  'union-find': UNION_FIND_QUIZ,
  'binary-search': BINARY_SEARCH_QUIZ,
  'elementary-sorts': ELEMENTARY_SORTS_QUIZ,
  mergesort: MERGESORT_QUIZ,
  'priority-queue': PRIORITY_QUEUE_QUIZ,
  quicksort: QUICKSORT_QUIZ,
  'symbol-tables': SYMBOL_TABLES_QUIZ,
  bst: BST_QUIZ,
  'balanced-trees': BALANCED_TREES_QUIZ,
  'hash-tables': HASH_TABLES_QUIZ,
  'undirected-graphs': UNDIRECTED_GRAPHS_QUIZ,
  'directed-graphs': DIRECTED_GRAPHS_QUIZ,
  mst: MST_QUIZ,
  'shortest-paths': SHORTEST_PATHS_QUIZ,
};

export function getQuizPack(quizId: string): LessonQuizPack | undefined {
  return QUIZ_PACKS[quizId];
}
