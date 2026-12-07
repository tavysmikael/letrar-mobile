import ts from 'typescript';
import type { AudioAsset } from '../../src/content/schema.ts';

// Parse only: never import or evaluate a registry supplied to validation.
export function validateBundledAudioRegistry(
  source: string,
  assets: readonly Pick<AudioAsset, 'id' | 'file'>[],
): string[] {
  const diagnostics = ts.transpileModule(source, {
    fileName: 'bundled-audio.ts',
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
    },
  }).diagnostics;
  if (
    diagnostics?.some(
      (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
    )
  ) {
    throw new Error('Invalid bundledAudio registry syntax');
  }
  const tree = ts.createSourceFile(
    'bundled-audio.ts',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const statement = tree.statements[0];
  if (
    tree.statements.length !== 1 ||
    !statement ||
    !ts.isVariableStatement(statement) ||
    !statement.modifiers?.some(
      (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
    ) ||
    !(statement.declarationList.flags & ts.NodeFlags.Const) ||
    statement.declarationList.declarations.length !== 1
  )
    throw new Error('Expected a single exported const bundledAudio registry');
  const declaration = statement.declarationList.declarations[0]!;
  if (
    !ts.isIdentifier(declaration.name) ||
    declaration.name.text !== 'bundledAudio' ||
    !declaration.initializer ||
    !ts.isObjectLiteralExpression(declaration.initializer)
  ) {
    throw new Error('Expected a static bundledAudio object');
  }

  const references = new Map<string, string>();
  for (const property of declaration.initializer.properties) {
    if (
      !ts.isPropertyAssignment(property) ||
      !ts.isStringLiteral(property.name)
    ) {
      throw new Error(
        'Audio registry entries must have literal IDs and static require calls',
      );
    }
    const call = property.initializer;
    if (
      !ts.isCallExpression(call) ||
      !ts.isIdentifier(call.expression) ||
      call.expression.text !== 'require' ||
      call.questionDotToken ||
      call.typeArguments?.length ||
      call.arguments.length !== 1 ||
      !ts.isStringLiteral(call.arguments[0]!)
    ) {
      throw new Error('Audio registry entries must use static require calls');
    }
    const id = property.name.text;
    if (references.has(id))
      throw new Error(`Duplicate audio registry ID: ${id}`);
    references.set(id, call.arguments[0]!.text);
  }

  const issues: string[] = [];
  const expectedIds = new Set(assets.map((asset) => asset.id));
  for (const asset of assets) {
    if (references.get(asset.id) !== '../../../' + asset.file) {
      issues.push(`${asset.id}: missing or incorrect static bundle reference`);
    }
  }
  for (const id of references.keys()) {
    if (!expectedIds.has(id))
      issues.push(`${id}: audio registry entry is absent from the manifest`);
  }
  return issues;
}
