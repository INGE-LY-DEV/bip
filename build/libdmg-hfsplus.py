# Correctif de libdmg-hfsplus : « addall » doit copier les liens symboliques et les droits d'exécution.
import sys
p=sys.argv[1]+'/hfs/hfslib.c'; s=open(p).read()
s=s.replace('''		if((tmp = opendir(ent->d_name)) != NULL) {
			closedir(tmp);
			printf("folder: %s\\n", fullName);''','''		struct stat lst;
		ASSERT(lstat(ent->d_name, &lst) == 0, "lstat");
		if(S_ISLNK(lst.st_mode)) {
			char target[1024];
			ssize_t len = readlink(ent->d_name, target, sizeof(target) - 1);
			ASSERT(len > 0, "readlink");
			target[len] = '\\0';
			ASSERT(makeSymlink(fullName, target, volume), "makeSymlink");
			continue;
		}
		if((tmp = opendir(ent->d_name)) != NULL) {
			closedir(tmp);
			printf("folder: %s\\n", fullName);''',1)
s=s.replace('''			free(outFile);
			
			if(strncmp(fullName, "/Applications/"''','''			free(outFile);
			chmodFile(fullName, lst.st_mode & 0777, volume);
			
			if(strncmp(fullName, "/Applications/"''',1)
assert 'S_ISLNK' in s and 'lst.st_mode & 0777' in s
if '#include <unistd.h>' not in s: s='#include <unistd.h>\n'+s
open(p,'w').write(s)
