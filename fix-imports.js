const fs = require('fs');
const glob = require('glob');

const fixFile = (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix imports that go out of modules/auth
    content = content.replace(/from '\.\.\/users/g, "from '../../users");
    content = content.replace(/from '\.\.\/\.\.\/users/g, "from '../../../users");
    content = content.replace(/from '\.\.\/\.\.\/types/g, "from '../../../types");
    content = content.replace(/from '\.\.\/\.\.\/\.\.\/types/g, "from '../../../../types");
    content = content.replace(/from '\.\.\/\.\.\/common/g, "from '../../../common");
    content = content.replace(/from '\.\.\/\.\.\/\.\.\/common/g, "from '../../../../common");
    content = content.replace(/from '\.\.\/\.\.\/config/g, "from '../../../config");
    content = content.replace(/from '\.\.\/\.\.\/\.\.\/config/g, "from '../../../../config");
    content = content.replace(/from '\.\.\/\.\.\/infrastructure/g, "from '../../../infrastructure");
    content = content.replace(/from '\.\.\/\.\.\/\.\.\/infrastructure/g, "from '../../../../infrastructure");

    // Fix imports within modules/auth
    content = content.replace(/from '\.\.\/dto/g, "from '../dto");
    content = content.replace(/from '\.\.\/services/g, "from '../services");
    
    // specific to local.strategy.ts inside infrastructure/strategies
    if (filePath.includes('local.strategy.ts')) {
        content = content.replace(/from '\.\.\/services\/auth\.service'/g, "from '../../application/services/auth.service'");
    }

    fs.writeFileSync(filePath, content);
}

const files = glob.sync('/home/wadmin/Workspace/Templates/nest_template-prisma-web-api/src/modules/auth/**/*.ts');
files.forEach(fixFile);

