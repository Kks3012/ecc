import { type SchemaTypeDefinition } from 'sanity'
import { opp } from './opp'
import { subject } from './subject'
import { student } from './student'
import { studentChoice } from './studentChoice'

export const schemaTypes: SchemaTypeDefinition[] = [opp, subject, student, studentChoice]

export const schema: { types: SchemaTypeDefinition[] } = {
  types: schemaTypes,
}