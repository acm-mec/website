{
  description = "ACM MEC Website development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { self, nixpkgs, ... }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forEachSystem = nixpkgs.lib.genAttrs systems;
    in
    {
      devShells = forEachSystem (system:
        let
          pkgs = import nixpkgs { inherit system; };
        in
        {
          default = pkgs.mkShell {
            name = "acm-mec-website";
            buildInputs = with pkgs; [
              nodejs_20
              npm
              git
              curl
            ];

            shellHook = ''
              echo "ACM MEC Website — development shell"
              echo "Node: $(node --version)  npm: $(npm --version)"
              echo ""
              echo "Get started:"
              echo "  cd club-website"
              echo "  npm install"
              echo "  npm run dev        # http://localhost:5173"
              echo "  npm run build      # production build to dist/"
              echo "  npm run lint       # oxlint static analysis"
              echo ""
            '';
          };
        }
      );

      packages = forEachSystem (system:
        let
          pkgs = import nixpkgs { inherit system; };
        in
        {
          default = pkgs.stdenv.mkDerivation {
            name = "acm-mec-website";
            src = ./.;
            buildInputs = with pkgs; [ nodejs_20 npm ];

            buildPhase = ''
              cd club-website
              npm install
              npm run build
            '';

            installPhase = ''
              mkdir -p $out
              cp -r club-website/dist $out/dist
            '';

            meta = with pkgs.lib; {
              description = "ACM MEC Website — static React SPA";
              homepage = "https://github.com/acm-mec/website";
              license = licenses.mit;
              platforms = platforms.all;
            };
          };
        }
      );
    };
}
